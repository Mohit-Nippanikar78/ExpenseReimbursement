import { prisma } from './db';

interface ApprovalRule {
  id: string;
  sequence: any;
  condition: any;
  hybrid: boolean;
}

interface Approval {
  id: string;
  decision: string | null;
  approverId: string;
  step: number;
}

interface ApprovalEngineResult {
  finalDecision: 'PENDING' | 'APPROVED' | 'REJECTED';
  nextApprover?: string;
  completed: boolean;
}

export async function evaluateApprovalRule(
  expenseId: string,
  rule: ApprovalRule,
  currentApprovals: Approval[]
): Promise<ApprovalEngineResult> {
  const condition = rule.condition as {
    type: 'PERCENTAGE' | 'SPECIFIC' | 'HYBRID';
    value?: number;
    userId?: string;
    percentage?: number;
    specificUserId?: string;
    approvers?: string[];
  };

  // Handle SPECIFIC approver type
  if (condition.type === 'SPECIFIC' && condition.userId) {
    const specificApproval = currentApprovals.find(
      a => a.approverId === condition.userId
    );
    
    if (specificApproval?.decision === 'APPROVED') {
      return { finalDecision: 'APPROVED', completed: true };
    }
    
    if (specificApproval?.decision === 'REJECTED') {
      return { finalDecision: 'REJECTED', completed: true };
    }
    
    return { 
      finalDecision: 'PENDING', 
      nextApprover: condition.userId,
      completed: false 
    };
  }

  // Handle PERCENTAGE approver type
  if (condition.type === 'PERCENTAGE' && condition.value) {
    const approvers = condition.approvers || [];
    const totalApprovers = approvers.length;
    const threshold = condition.value;
    
    const approvedCount = currentApprovals.filter(
      a => a.decision === 'APPROVED'
    ).length;
    
    const rejectedCount = currentApprovals.filter(
      a => a.decision === 'REJECTED'
    ).length;
    
    const requiredApprovals = Math.ceil(totalApprovers * threshold);
    
    // Check if threshold is met
    if (approvedCount >= requiredApprovals) {
      return { finalDecision: 'APPROVED', completed: true };
    }
    
    // Check if rejection is inevitable
    const remainingApprovers = totalApprovers - (approvedCount + rejectedCount);
    if (approvedCount + remainingApprovers < requiredApprovals) {
      return { finalDecision: 'REJECTED', completed: true };
    }
    
    return { finalDecision: 'PENDING', completed: false };
  }

  // Handle HYBRID type
  if (condition.type === 'HYBRID') {
    const specificUserId = condition.specificUserId;
    const percentage = condition.percentage || 0.6;
    const approvers = condition.approvers || [];
    
    // Check if specific approver approved
    if (specificUserId) {
      const specificApproval = currentApprovals.find(
        a => a.approverId === specificUserId
      );
      
      if (specificApproval?.decision === 'APPROVED') {
        return { finalDecision: 'APPROVED', completed: true };
      }
    }
    
    // Check percentage threshold
    const totalApprovers = approvers.length;
    const approvedCount = currentApprovals.filter(
      a => a.decision === 'APPROVED'
    ).length;
    
    const requiredApprovals = Math.ceil(totalApprovers * percentage);
    
    if (approvedCount >= requiredApprovals) {
      return { finalDecision: 'APPROVED', completed: true };
    }
    
    return { finalDecision: 'PENDING', completed: false };
  }

  return { finalDecision: 'PENDING', completed: false };
}

export async function processApprovalDecision(
  expenseId: string,
  approvalId: string,
  decision: 'APPROVED' | 'REJECTED',
  comment?: string
): Promise<void> {
  // Update the approval decision
  await prisma.approval.update({
    where: { id: approvalId },
    data: {
      decision,
      comment,
      decidedAt: new Date(),
    },
  });

  // Get expense with all approvals
  const expense = await prisma.expense.findUnique({
    where: { id: expenseId },
    include: {
      approvals: true,
      company: {
        include: {
          approvalRules: true,
        },
      },
    },
  });

  if (!expense) {
    throw new Error('Expense not found');
  }

  // Get the first approval rule (simplified - in production you'd match based on criteria)
  const rule = expense.company.approvalRules[0];
  
  if (!rule) {
    // No rule defined, auto-approve
    await prisma.expense.update({
      where: { id: expenseId },
      data: { status: 'APPROVED' },
    });
    return;
  }

  // Evaluate the approval rule
  const result = await evaluateApprovalRule(expenseId, rule, expense.approvals);

  // Update expense status if completed
  if (result.completed) {
    await prisma.expense.update({
      where: { id: expenseId },
      data: { status: result.finalDecision },
    });
  }
}

export async function createApprovalWorkflow(
  expenseId: string,
  companyId: string
): Promise<void> {
  // Get approval rules for the company
  const rules = await prisma.approvalRule.findMany({
    where: { companyId },
  });

  if (rules.length === 0) {
    // No rules, auto-approve or set to pending
    return;
  }

  const rule = rules[0]; // Simplified - take first rule
  const sequence = rule.sequence as Array<{ role?: string; userId?: string }>;

  // Create approval records based on sequence
  for (let i = 0; i < sequence.length; i++) {
    const stepConfig = sequence[i];
    
    if (stepConfig.userId) {
      // Create approval for specific user
      await prisma.approval.create({
        data: {
          expenseId,
          approverId: stepConfig.userId,
          step: i + 1,
        },
      });
    } else if (stepConfig.role) {
      // Find users with this role and create approvals
      const users = await prisma.user.findMany({
        where: {
          companyId,
          role: stepConfig.role,
        },
      });

      for (const user of users) {
        await prisma.approval.create({
          data: {
            expenseId,
            approverId: user.id,
            step: i + 1,
          },
        });
      }
    }
  }
}
