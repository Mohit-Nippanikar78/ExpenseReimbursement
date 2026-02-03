import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { requireAuth } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const authUser = requireAuth(req);

    // Get stats
    const [
      pendingExpenses,
      totalExpenses,
      pendingApprovals,
      approvedThisMonth,
    ] = await Promise.all([
      prisma.expense.count({
        where: {
          companyId: authUser.companyId,
          submitterId: authUser.userId,
          status: 'PENDING',
        },
      }),
      prisma.expense.count({
        where: {
          companyId: authUser.companyId,
          submitterId: authUser.userId,
        },
      }),
      prisma.approval.count({
        where: {
          approverId: authUser.userId,
          decision: null,
        },
      }),
      prisma.expense.count({
        where: {
          companyId: authUser.companyId,
          status: 'APPROVED',
          createdAt: {
            gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
          },
        },
      }),
    ]);

    return NextResponse.json({
      pendingExpenses,
      totalExpenses,
      pendingApprovals,
      approvedThisMonth,
    });
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    console.error('Get dashboard stats error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
