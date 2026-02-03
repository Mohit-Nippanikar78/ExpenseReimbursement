'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Button from '@/components/Button';

export default function DashboardPage() {
  const router = useRouter();
  const [stats, setStats] = useState({
    pendingExpenses: 0,
    totalExpenses: 0,
    pendingApprovals: 0,
    approvedThisMonth: 0,
  });
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    fetchDashboardData(token);
  }, [router]);

  const fetchDashboardData = async (token: string) => {
    try {
      const [userRes, statsRes] = await Promise.all([
        fetch('/api/auth/me', {
          headers: { 'Authorization': `Bearer ${token}` },
        }),
        fetch('/api/dashboard/stats', {
          headers: { 'Authorization': `Bearer ${token}` },
        }),
      ]);

      if (userRes.ok) {
        const userData = await userRes.json();
        setUser(userData);
      }

      if (statsRes.ok) {
        const statsData = await statsRes.json();
        setStats(statsData);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  if (!user) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">💰 ExpenseTeam</h1>
            <div className="flex items-center gap-4">
              <span className="text-gray-600">Welcome, {user.name}</span>
              <Button variant="outline" onClick={handleLogout}>Logout</Button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex gap-6 py-4">
            <Link href="/dashboard" className="text-brand font-semibold border-b-2 border-brand pb-2">
              Dashboard
            </Link>
            <Link href="/expenses" className="text-gray-600 hover:text-brand pb-2">
              Expenses
            </Link>
            <Link href="/approvals/inbox" className="text-gray-600 hover:text-brand pb-2">
              Approvals
            </Link>
            {user.role === 'ADMIN' && (
              <Link href="/company/settings" className="text-gray-600 hover:text-brand pb-2">
                Settings
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Pending Expenses</p>
                <p className="text-3xl font-bold text-brand mt-2">{stats.pendingExpenses}</p>
              </div>
              <div className="text-4xl">📝</div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total Expenses</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalExpenses}</p>
              </div>
              <div className="text-4xl">💼</div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Pending Approvals</p>
                <p className="text-3xl font-bold text-yellow-600 mt-2">{stats.pendingApprovals}</p>
              </div>
              <div className="text-4xl">⏳</div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Approved This Month</p>
                <p className="text-3xl font-bold text-green-600 mt-2">{stats.approvedThisMonth}</p>
              </div>
              <div className="text-4xl">✅</div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Link href="/expenses/submit">
                <Button className="w-full">
                  ➕ Submit New Expense
                </Button>
              </Link>
              <Link href="/expenses">
                <Button variant="outline" className="w-full">
                  📋 View All Expenses
                </Button>
              </Link>
              {(user.role === 'MANAGER' || user.role === 'ADMIN') && (
                <Link href="/approvals/inbox">
                  <Button variant="secondary" className="w-full">
                    ✓ Review Approvals
                  </Button>
                </Link>
              )}
            </div>
          </div>

          <div className="bg-gradient-to-br from-brand to-brand-light rounded-lg shadow p-6 text-black">
            <h2 className="text-xl font-bold mb-4">💡 Tips</h2>
            <ul className="space-y-2 text-sm">
              <li>✓ Use OCR to scan receipts automatically</li>
              <li>✓ Submit expenses within 30 days for faster approval</li>
              <li>✓ Include detailed descriptions for clarity</li>
              <li>✓ Check approval status regularly</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
