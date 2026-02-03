'use client';

import React from 'react';

interface ApprovalStep {
  step: number;
  approver: {
    name: string;
  };
  decision: string | null;
  decidedAt: string | null;
}

interface ApprovalStepperProps {
  approvals: ApprovalStep[];
}

export default function ApprovalStepper({ approvals }: ApprovalStepperProps) {
  const sortedApprovals = [...approvals].sort((a, b) => a.step - b.step);

  const getStepStatus = (approval: ApprovalStep) => {
    if (approval.decision === 'APPROVED') return 'approved';
    if (approval.decision === 'REJECTED') return 'rejected';
    return 'pending';
  };

  const getStepColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-500 border-green-500';
      case 'rejected':
        return 'bg-red-500 border-red-500';
      case 'pending':
        return 'bg-gray-300 border-gray-300';
      default:
        return 'bg-gray-200 border-gray-200';
    }
  };

  return (
    <div className="py-6">
      <div className="flex justify-between items-start relative">
        {/* Progress line */}
        <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200 z-0" />
        
        {sortedApprovals.map((approval, index) => {
          const status = getStepStatus(approval);
          
          return (
            <div key={approval.step} className="flex flex-col items-center relative z-10 flex-1">
              {/* Step circle */}
              <div className={`w-10 h-10 rounded-full border-4 ${getStepColor(status)} bg-white flex items-center justify-center`}>
                {status === 'approved' && <span className="text-white">✓</span>}
                {status === 'rejected' && <span className="text-white">✕</span>}
                {status === 'pending' && <span className="text-gray-600 text-sm">{approval.step}</span>}
              </div>
              
              {/* Step label */}
              <div className="mt-3 text-center">
                <p className="font-medium text-sm">{approval.approver.name}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {status === 'pending' ? 'Pending' : approval.decision}
                </p>
                {approval.decidedAt && (
                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(approval.decidedAt).toLocaleDateString()}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
