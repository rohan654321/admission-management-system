'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Layout from '@/components/layout/layout';
import LoadingSpinner from '@/components/Common/LoadingSpinner';
import ErrorMessage from '@/components/Common/ErrorMessage';
import { admissionService } from '@/services/admissionService';
import { Admission } from '@/types';
import toast from 'react-hot-toast';

export default function AdmissionDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const [admission, setAdmission] = useState<Admission | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchAdmissionDetails();
  }, []);

  const fetchAdmissionDetails = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await admissionService.getAdmissionById(params.id as string);
      if (response.success && response.data) {
        setAdmission(response.data);
      } else {
        setError('Failed to fetch admission details');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      toast.error('Failed to fetch admission details');
    } finally {
      setLoading(false);
    }
  };

  const handleFeeUpdate = async (feeStatus: 'Pending' | 'Paid') => {
    try {
      setUpdating(true);
      const response = await admissionService.updateFeeStatus(admission!._id, feeStatus);
      if (response.success) {
        toast.success(`Fee status updated to ${feeStatus}`);
        fetchAdmissionDetails();
      } else {
        toast.error('Failed to update fee status');
      }
    } catch (error) {
      toast.error('Error updating fee status');
    } finally {
      setUpdating(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-96">
          <LoadingSpinner size="lg" />
        </div>
      </Layout>
    );
  }

  if (error || !admission) {
    return (
      <Layout>
        <ErrorMessage message={error || 'Admission not found'} onRetry={fetchAdmissionDetails} />
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          {/* Header */}
          <div className="bg-blue-600 px-6 py-4">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold text-white">Admission Details</h1>
              <div className="space-x-2">
                <button
                  onClick={handlePrint}
                  className="px-4 py-2 bg-white text-blue-600 rounded-md hover:bg-blue-50"
                >
                  Print
                </button>
                <button
                  onClick={() => router.back()}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
                >
                  Back
                </button>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Admission Number */}
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <h2 className="text-sm font-medium text-gray-500">Admission Number</h2>
              <p className="text-2xl font-bold text-gray-900">
                {admission.admissionNumber || 'Not generated yet'}
              </p>
              {!admission.admissionNumber && admission.feeStatus === 'Pending' && (
                <p className="text-sm text-yellow-600 mt-1">
                  Admission number will be generated after fee payment
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Student Information */}
              <div className="border rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Student Information</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Full Name</label>
                    <p className="text-gray-900">
                      {typeof admission.applicant !== 'string' && 
                        `${admission.applicant?.firstName} ${admission.applicant?.lastName}`}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Email</label>
                    <p className="text-gray-900">
                      {typeof admission.applicant !== 'string' && admission.applicant?.email}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Phone</label>
                    <p className="text-gray-900">
                      {typeof admission.applicant !== 'string' && admission.applicant?.phone}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Category</label>
                    <p className="text-gray-900">
                      {typeof admission.applicant !== 'string' && admission.applicant?.category}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Marks</label>
                    <p className="text-gray-900">
                      {typeof admission.applicant !== 'string' && admission.applicant?.marks}%
                    </p>
                  </div>
                </div>
              </div>

              {/* Program Information */}
              <div className="border rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Program Information</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Program</label>
                    <p className="text-gray-900">
                      {typeof admission.program !== 'string' && admission.program?.name}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Course Type</label>
                    <p className="text-gray-900">
                      {typeof admission.program !== 'string' && admission.program?.courseType}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Entry Type</label>
                    <p className="text-gray-900">
                      {typeof admission.program !== 'string' && admission.program?.entryType}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Duration</label>
                    <p className="text-gray-900">
                      {typeof admission.program !== 'string' && admission.program?.duration} years
                    </p>
                  </div>
                </div>
              </div>

              {/* Admission Information */}
              <div className="border rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Admission Information</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Quota</label>
                    <p className="text-gray-900">{admission.quota.name}</p>
                  </div>
                  {admission.quota.allotmentNumber && (
                    <div>
                      <label className="text-sm font-medium text-gray-500">Allotment Number</label>
                      <p className="text-gray-900">{admission.quota.allotmentNumber}</p>
                    </div>
                  )}
                  <div>
                    <label className="text-sm font-medium text-gray-500">Academic Year</label>
                    <p className="text-gray-900">
                      {typeof admission.academicYear !== 'string' && admission.academicYear?.year}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Allocated Date</label>
                    <p className="text-gray-900">
                      {new Date(admission.allocatedDate).toLocaleDateString()}
                    </p>
                  </div>
                  {admission.confirmedDate && (
                    <div>
                      <label className="text-sm font-medium text-gray-500">Confirmed Date</label>
                      <p className="text-gray-900">
                        {new Date(admission.confirmedDate).toLocaleDateString()}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Status Information */}
              <div className="border rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Status Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Admission Status</label>
                    <div className="mt-1">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        admission.status === 'Confirmed' ? 'bg-green-100 text-green-800' :
                        admission.status === 'Allocated' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {admission.status}
                      </span>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Fee Status</label>
                    <div className="mt-2">
                      {admission.feeStatus === 'Pending' ? (
                        <button
                          onClick={() => handleFeeUpdate('Paid')}
                          disabled={updating}
                          className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50"
                        >
                          {updating ? 'Updating...' : 'Mark as Paid'}
                        </button>
                      ) : (
                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                          Paid
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Documents Section */}
            {typeof admission.applicant !== 'string' && admission.applicant?.documents && (
              <div className="mt-6 border rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Document Status</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Document Status:</p>
                    <p className="font-medium">
                      {admission.applicant.documents.status}
                    </p>
                  </div>
                  {admission.applicant.documents.submittedDate && (
                    <div>
                      <p className="text-sm text-gray-600">Submitted Date:</p>
                      <p className="font-medium">
                        {new Date(admission.applicant.documents.submittedDate).toLocaleDateString()}
                      </p>
                    </div>
                  )}
                  {admission.applicant.documents.verifiedDate && (
                    <div>
                      <p className="text-sm text-gray-600">Verified Date:</p>
                      <p className="font-medium">
                        {new Date(admission.applicant.documents.verifiedDate).toLocaleDateString()}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}