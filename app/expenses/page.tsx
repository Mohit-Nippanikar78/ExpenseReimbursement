'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Button from '@/components/Button';
import ExpenseList from '@/components/ExpenseList';

export default function ExpensesPage() {
  const router = useRouter();
  const [expenses, setExpenses] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    fetchExpenses(token);
  }, [router]);

  const fetchExpenses = async (token: string) => {
    try {
      const response = await fetch('/api/expenses?me=true', {
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (response.ok) {
        const data = await response.json();
        setExpenses(data);
      }
    } catch (error) {
      console.error('Error fetching expenses:', error);
    }
  };

  const handleExpenseClick = (expense: any) => {
    router.push(`/expenses/${expense.id}`);
  };

  const filteredExpenses = expenses.filter((exp: any) => {
    if (filter === 'all') return true;
    return exp.status === filter.toUpperCase();
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900">My Expenses</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg ${filter === 'all' ? 'bg-brand text-black' : 'bg-white text-gray-600'}`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-4 py-2 rounded-lg ${filter === 'pending' ? 'bg-brand text-black' : 'bg-white text-gray-600'}`}
            >
              Pending
            </button>
            <button
              onClick={() => setFilter('approved')}
              className={`px-4 py-2 rounded-lg ${filter === 'approved' ? 'bg-brand text-black' : 'bg-white text-gray-600'}`}
            >
              Approved
            </button>
            <button
              onClick={() => setFilter('rejected')}
              className={`px-4 py-2 rounded-lg ${filter === 'rejected' ? 'bg-brand text-black' : 'bg-white text-gray-600'}`}
            >
              Rejected
            </button>
          </div>

          <Link href="/expenses/submit">
            <Button>➕ Submit Expense</Button>
          </Link>
        </div>

        <ExpenseList expenses={filteredExpenses} onExpenseClick={handleExpenseClick} />
      </main>
    </div>
  );
}
