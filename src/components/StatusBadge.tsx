import React from 'react';
import { Batch } from '../types';

interface StatusBadgeProps {
  status: Batch['status'];
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const getStatusConfig = (status: Batch['status']) => {
    switch (status) {
      case 'collected':
        return {
          color: 'bg-blue-100 text-blue-800 border-blue-200',
          label: 'Collected'
        };
      case 'in-transit':
        return {
          color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
          label: 'In Transit'
        };
      case 'at-lab':
        return {
          color: 'bg-purple-100 text-purple-800 border-purple-200',
          label: 'At Lab'
        };
      case 'verified':
        return {
          color: 'bg-green-100 text-green-800 border-green-200',
          label: 'DNA Verified'
        };
      case 'rejected':
        return {
          color: 'bg-red-100 text-red-800 border-red-200',
          label: 'Rejected'
        };
      case 'shipped':
        return {
          color: 'bg-indigo-100 text-indigo-800 border-indigo-200',
          label: 'Shipped'
        };
      default:
        return {
          color: 'bg-gray-100 text-gray-800 border-gray-200',
          label: 'Unknown'
        };
    }
  };

  const config = getStatusConfig(status);

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${config.color}`}>
      {config.label}
    </span>
  );
};

export default StatusBadge;