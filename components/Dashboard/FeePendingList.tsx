import React from 'react';
import { Admission } from '../../types';

interface FeePendingListProps {
  fees: Admission[];
}

export default function FeePendingList({ fees }: FeePendingListProps) {
  if (fees.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4">Pending Fees</h3>
        <p className="text-gray-500 text-center py-8">No pending fees</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold mb-4">Pending Fees</h3>
      <div className="space-y-3">
        {fees.map((fee) => (
          <div key={fee._id} className="flex justify-between items-center border-b pb-2">
            <div>
              <p className="font-medium">
                {typeof fee.applicant !== 'string' && 
                  `${fee.applicant?.firstName} ${fee.applicant?.lastName}`}
              </p>
              <p className="text-sm text-gray-500">
                {typeof fee.program !== 'string' && fee.program?.name}
              </p>
            </div>
            <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">
              Pending
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}