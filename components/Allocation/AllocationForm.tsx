import React, { useState } from 'react';
import { AllocationFormData, Program, Applicant } from '../../types';

interface AllocationFormProps {
  programs: Program[];
  applicants: Applicant[];
  onSubmit: (data: AllocationFormData) => Promise<void>;
  isLoading?: boolean;
}

export default function AllocationForm({ 
  programs, 
  applicants, 
  onSubmit, 
  isLoading = false 
}: AllocationFormProps) {
  const [formData, setFormData] = useState<AllocationFormData>({
    applicantId: '',
    programId: '',
    quotaName: 'KCET',
    allotmentNumber: '',
    allocationType: 'government',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white shadow-md rounded-lg p-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Allocation Type *
        </label>
        <div className="flex space-x-4">
          <label className="inline-flex items-center">
            <input
              type="radio"
              name="allocationType"
              value="government"
              checked={formData.allocationType === 'government'}
              onChange={handleChange}
              className="form-radio text-blue-600"
            />
            <span className="ml-2">Government Quota</span>
          </label>
          <label className="inline-flex items-center">
            <input
              type="radio"
              name="allocationType"
              value="management"
              checked={formData.allocationType === 'management'}
              onChange={handleChange}
              className="form-radio text-blue-600"
            />
            <span className="ml-2">Management Quota</span>
          </label>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Applicant *
        </label>
        <select
          name="applicantId"
          required
          value={formData.applicantId}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="">Select Applicant</option>
          {applicants.map((applicant) => (
            <option key={applicant._id} value={applicant._id}>
              {applicant.firstName} {applicant.lastName} - {applicant.email}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Program *
        </label>
        <select
          name="programId"
          required
          value={formData.programId}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="">Select Program</option>
          {programs.map((program) => (
            <option key={program._id} value={program._id}>
              {program.name} ({program.courseType} - {program.entryType})
            </option>
          ))}
        </select>
      </div>

      {formData.allocationType === 'government' && (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quota *
            </label>
            <select
              name="quotaName"
              required
              value={formData.quotaName}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="KCET">KCET</option>
              <option value="COMEDK">COMEDK</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Allotment Number *
            </label>
            <input
              type="text"
              name="allotmentNumber"
              required
              value={formData.allotmentNumber}
              onChange={handleChange}
              placeholder="e.g., KCET-2024-001234"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </>
      )}

      <div className="flex justify-end space-x-4">
        <button
          type="button"
          onClick={() => window.history.back()}
          className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
        >
          {isLoading ? 'Allocating...' : 'Allocate Seat'}
        </button>
      </div>
    </form>
  );
}