'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ExpenseForm, { ExpenseFormData } from '@/components/ExpenseForm';

export default function SubmitExpensePage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data: ExpenseFormData) => {
    setIsLoading(true);

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/login');
        return;
      }

      const response = await fetch('/api/expenses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        alert('Expense submitted successfully!');
        router.push('/expenses');
      } else {
        const error = await response.json();
        alert(error.error || 'Failed to submit expense');
      }
    } catch (error) {
      console.error('Error submitting expense:', error);
      alert('Failed to submit expense');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Submit Expense</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg p-8">
          <ExpenseForm onSubmit={handleSubmit} isLoading={isLoading} />
        </div>
      </main>
    </div>
  );
}
