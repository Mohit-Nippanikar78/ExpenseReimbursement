'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/Button';
import Modal from '@/components/Modal';

export default function ApprovalsInboxPage() {
  const router = useRouter();
  const [approvals, setApprovals] = useState([]);
  const [selectedApproval, setSelectedApproval] = useState<any>(null);
  const [comment, setComment] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    fetchApprovals(token);
  }, [router]);

  const fetchApprovals = async (token: string) => {
    try {
      const response = await fetch('/api/approvals/inbox', {
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (response.ok) {
        const data = await response.json();
        setApprovals(data);
      }
    } catch (error) {
      console.error('Error fetching approvals:', error);
    }
  };

  const handleApprovalClick = (approval: any) => {
    setSelectedApproval(approval);
    setIsModalOpen(true);
  };

  const handleDecision = async (decision: 'APPROVED' | 'REJECTED') => {
    if (!selectedApproval) return;

    setIsSubmitting(true);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(
        `/api/approvals/${selectedApproval.id}/decision`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
          body: JSON.stringify({ decision, comment }),
        }
      );

      if (response.ok) {
        alert(`Expense ${decision.toLowerCase()} successfully!`);
        setIsModalOpen(false);
        setComment('');
        fetchApprovals(token!);
      } else {
        alert('Failed to process decision');
      }
    } catch (error) {
      console.error('Error processing decision:', error);
      alert('Failed to process decision');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Approval Inbox</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {approvals.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">✅</div>
            <p className="text-gray-500 text-lg">No pending approvals</p>
          </div>
        ) : (
          <div className="space-y-4">
            {approvals.map((approval: any) => (
              <div
                key={approval.id}
                className="bg-white rounded-lg shadow p-6 cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => handleApprovalClick(approval)}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-2">
                      {approval.expense.category}
                    </h3>
                    <p className="text-gray-600 mb-3">
                      {approval.expense.description}
                    </p>
                    <div className="flex gap-4 text-sm text-gray-500">
                      <span>👤 {approval.expense.submitter.name}</span>
                      <span>
                        📅{' '}
                        {new Date(approval.expense.date).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-brand mb-2">
                      {approval.expense.currency} {approval.expense.amount.toFixed(2)}
                    </div>
                    <div className="text-sm text-gray-500">
                      Base: ${approval.expense.amountInBase.toFixed(2)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Approval Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Review Expense"
        footer={
          <>
            <Button
              variant="outline"
              onClick={() => setIsModalOpen(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => handleDecision('REJECTED')}
              disabled={isSubmitting}
            >
              Reject
            </Button>
            <Button
              onClick={() => handleDecision('APPROVED')}
              disabled={isSubmitting}
            >
              Approve
            </Button>
          </>
        }
      >
        {selectedApproval && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Submitted by
              </label>
              <p>{selectedApproval.expense.submitter.name}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category
              </label>
              <p>{selectedApproval.expense.category}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Amount
              </label>
              <p className="text-2xl font-bold text-brand">
                {selectedApproval.expense.currency}{' '}
                {selectedApproval.expense.amount.toFixed(2)}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <p>{selectedApproval.expense.description}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date
              </label>
              <p>
                {new Date(selectedApproval.expense.date).toLocaleDateString()}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Comment (Optional)
              </label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="input-field w-full"
                rows={3}
                placeholder="Add a comment..."
              />
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
