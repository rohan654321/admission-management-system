'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Layout from '@/components/layout/layout';
import LoadingSpinner from '@/components/Common/LoadingSpinner';
import ErrorMessage from '@/components/Common/ErrorMessage';
import { applicantService } from '@/services/applicantService';
import { Applicant } from '@/types';
import toast from 'react-hot-toast';

export default function ApplicantDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const [applicant, setApplicant] = useState<Applicant | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updating, setUpdating] = useState(false);

  const id = params?.id as string;

  useEffect(() => {
    if (id) {
      fetchApplicantDetails();
    } else {
      setError('Invalid applicant ID');
      setLoading(false);
    }
  }, [id]);

  const fetchApplicantDetails = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await applicantService.getApplicantById(id);
      if (response.success && response.data) {
        setApplicant(response.data);
      } else {
        setError('Applicant not found');
      }
    } catch (err: any) {
      console.error('Error fetching applicant:', err);
      if (err.response?.status === 404) {
        setError('Applicant not found');
      } else {
        setError(err instanceof Error ? err.message : 'An error occurred');
      }
      toast.error('Failed to fetch applicant details');
    } finally {
      setLoading(false);
    }
  };

  const handleDocumentStatusUpdate = async (status: 'Pending' | 'Submitted' | 'Verified') => {
    try {
      setUpdating(true);
      const response = await applicantService.updateDocumentStatus(id, status);
      if (response.success) {
        toast.success(`Document status updated to ${status}`);
        fetchApplicantDetails();
      } else {
        toast.error('Failed to update document status');
      }
    } catch (error) {
      toast.error('Error updating document status');
    } finally {
      setUpdating(false);
    }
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

  if (error || !applicant) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto">
          <ErrorMessage 
            message={error || 'Applicant not found'} 
            onRetry={fetchApplicantDetails}
          />
          <div className="mt-4 text-center">
            <button
              onClick={() => router.push('/applicants')}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Back to Applicants
            </button>
          </div>
        </div>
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
              <h1 className="text-2xl font-bold text-white">Applicant Details</h1>
              <button
                onClick={() => router.back()}
                className="px-4 py-2 bg-white text-blue-600 rounded-md hover:bg-blue-50"
              >
                Back
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Personal Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="border rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Full Name</label>
                    <p className="text-gray-900">{applicant.firstName} {applicant.lastName}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Email</label>
                    <p className="text-gray-900">{applicant.email}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Phone</label>
                    <p className="text-gray-900">{applicant.phone || '-'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Date of Birth</label>
                    <p className="text-gray-900">
                      {applicant.dateOfBirth ? new Date(applicant.dateOfBirth).toLocaleDateString() : '-'}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Category</label>
                    <p className="text-gray-900">{applicant.category}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Marks</label>
                    <p className="text-gray-900">{applicant.marks}%</p>
                  </div>
                </div>
              </div>

              {/* Address Information */}
              <div className="border rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Address</h3>
                {applicant.address ? (
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Street</label>
                      <p className="text-gray-900">{applicant.address.street || '-'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">City</label>
                      <p className="text-gray-900">{applicant.address.city || '-'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">State</label>
                      <p className="text-gray-900">{applicant.address.state || '-'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Pincode</label>
                      <p className="text-gray-900">{applicant.address.pincode || '-'}</p>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-500">No address provided</p>
                )}
              </div>
            </div>

            {/* Document Status */}
            <div className="border rounded-lg p-4 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Document Status</h3>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Current Status:</p>
                  <p className="font-medium mt-1">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      applicant.documents.status === 'Verified' ? 'bg-green-100 text-green-800' :
                      applicant.documents.status === 'Submitted' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {applicant.documents.status}
                    </span>
                  </p>
                </div>
                <div className="flex space-x-2">
                  {applicant.documents.status !== 'Submitted' && (
                    <button
                      onClick={() => handleDocumentStatusUpdate('Submitted')}
                      disabled={updating}
                      className="px-3 py-1 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 disabled:opacity-50 text-sm"
                    >
                      Mark Submitted
                    </button>
                  )}
                  {applicant.documents.status !== 'Verified' && (
                    <button
                      onClick={() => handleDocumentStatusUpdate('Verified')}
                      disabled={updating}
                      className="px-3 py-1 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 text-sm"
                    >
                      Mark Verified
                    </button>
                  )}
                </div>
              </div>
              {applicant.documents.submittedDate && (
                <p className="text-xs text-gray-500 mt-2">
                  Submitted on: {new Date(applicant.documents.submittedDate).toLocaleDateString()}
                </p>
              )}
              {applicant.documents.verifiedDate && (
                <p className="text-xs text-gray-500">
                  Verified on: {new Date(applicant.documents.verifiedDate).toLocaleDateString()}
                </p>
              )}
            </div>

            {/* Meta Information */}
            <div className="border rounded-lg p-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Additional Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Created At</label>
                  <p className="text-gray-900">{new Date(applicant.createdAt).toLocaleString()}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Last Updated</label>
                  <p className="text-gray-900">{new Date(applicant.updatedAt).toLocaleString()}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}