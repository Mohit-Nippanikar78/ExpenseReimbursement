import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { convertCurrency } from '@/lib/currency';
import { createApprovalWorkflow } from '@/lib/approvalEngine';

export async function GET(req: NextRequest) {
  try {
    const authUser = requireAuth(req);
    const { searchParams } = new URL(req.url);
    const meOnly = searchParams.get('me') === 'true';

    const where: any = { companyId: authUser.companyId };
    
    if (meOnly) {
      where.submitterId = authUser.userId;
    }

    const expenses = await prisma.expense.findMany({
      where,
      include: {
        submitter: {
          select: { id: true, name: true, email: true },
        },
        approvals: {
          include: {
            approver: {
              select: { id: true, name: true, email: true },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(expenses);
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    console.error('Get expenses error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const authUser = requireAuth(req);
    const { amount, currency, category, description, date, receiptUrl } = await req.json();

    // Validate input
    if (!amount || !currency || !category || !description || !date) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Get company to know base currency
    const company = await prisma.company.findUnique({
      where: { id: authUser.companyId },
    });

    if (!company) {
      return NextResponse.json({ error: 'Company not found' }, { status: 404 });
    }

    // Convert to base currency
    const amountInBase = await convertCurrency(
      amount,
      currency,
      company.currency
    );

    // Create expense
    const expense = await prisma.expense.create({
      data: {
        companyId: authUser.companyId,
        submitterId: authUser.userId,
        amount,
        currency,
        amountInBase,
        category,
        description,
        date: new Date(date),
        receiptUrl,
        status: 'PENDING',
      },
    });

    // Create approval workflow
    await createApprovalWorkflow(expense.id, authUser.companyId);

    return NextResponse.json(expense, { status: 201 });
  } catch (error: any) {
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    console.error('Create expense error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
