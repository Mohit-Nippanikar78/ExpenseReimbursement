import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { processApprovalDecision } from '@/lib/approvalEngine';

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const authUser = requireAuth(req);
    const { decision, comment } = await req.json();
    const approvalId = params.id;

    // Validate decision
    if (!decision || !['APPROVED', 'REJECTED'].includes(decision)) {
      return NextResponse.json(
        { error: 'Invalid decision' },
        { status: 400 }
      );
    }

    // Process the decision
    await processApprovalDecision(
      approvalId,
      approvalId,
      decision,
      comment
    );

    return NextResponse.json({ success: true });
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    console.error('Approval decision error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
