'use client';

import React from 'react';
import { format } from 'date-fns';

interface Expense {
  id: string;
  amount: number;
  currency: string;
  amountInBase: number;
  category: string;
  description: string;
  date: string;
  status: string;
  submitter: {
    name: string;
  };
}

interface ExpenseListProps {
  expenses: Expense[];
  onExpenseClick?: (expense: Expense) => void;
}

export default function ExpenseList({ expenses, onExpenseClick }: ExpenseListProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'APPROVED':
        return 'bg-green-100 text-green-800';
      case 'REJECTED':
        return 'bg-red-100 text-red-800';
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (expenses.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No expenses found</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {expenses.map((expense) => (
        <div
          key={expense.id}
          onClick={() => onExpenseClick?.(expense)}
          className="card hover:shadow-lg transition-shadow cursor-pointer"
        >
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-lg font-semibold">{expense.category}</h3>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(expense.status)}`}>
                  {expense.status}
                </span>
              </div>
              <p className="text-gray-600 mb-2">{expense.description}</p>
              <div className="flex gap-4 text-sm text-gray-500">
                <span>👤 {expense.submitter.name}</span>
                <span>📅 {format(new Date(expense.date), 'MMM dd, yyyy')}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-brand">
                {expense.currency} {expense.amount.toFixed(2)}
              </div>
              <div className="text-sm text-gray-500">
                Base: ${expense.amountInBase.toFixed(2)}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
