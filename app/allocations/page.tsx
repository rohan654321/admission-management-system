"use client"
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Layout from '@/components/layout/layout';
import AllocationForm from '../../components/Allocation/AllocationForm';
import LoadingSpinner from '../../components/Common/LoadingSpinner';
import ErrorMessage from '@/components/Common/ErrorMessage';
import { masterService } from '../../services/masterService';
import { applicantService } from '../../services/applicantService';
import { allocationService } from '@/services/allocationService';
import { Program, Applicant, AllocationFormData } from '../../types';
import toast from 'react-hot-toast';

export default function NewAllocation() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [applicants, setApplicants] = useState<Applicant[]>([]);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [allocatedData, setAllocatedData] = useState<any>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setFetching(true);
      setError(null);
      const [programsRes, applicantsRes] = await Promise.all([
        masterService.getPrograms(),
        applicantService.getApplicants(),
      ]);

      if (programsRes.success && programsRes.data) {
        setPrograms(programsRes.data);
      }
      if (applicantsRes.success && applicantsRes.data) {
        setApplicants(applicantsRes.data);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch data');
      toast.error('Failed to fetch data');
    } finally {
      setFetching(false);
    }
  };

  const handleSubmit = async (data: AllocationFormData) => {
    try {
      setLoading(true);
      let response;
      
      if (data.allocationType === 'government') {
        response = await allocationService.allocateGovernment({
          applicantId: data.applicantId,
          programId: data.programId,
          quotaName: data.quotaName as 'KCET' | 'COMEDK',
          allotmentNumber: data.allotmentNumber || '',
        });
        setSuccessMessage('✅ Government seat allocated successfully!');
      } else {
        response = await allocationService.allocateManagement({
          applicantId: data.applicantId,
          programId: data.programId,
          quotaName: 'Management',
        });
        setSuccessMessage('✅ Management seat allocated successfully!');
      }
      
      // Store allocated data for display
      if (response?.data) {
        setAllocatedData(response.data);
      }
      
      setShowSuccess(true);
      toast.success('Seat allocated successfully!');
      
      // Auto redirect after 3 seconds
      setTimeout(() => {
        router.push('/allocations');
      }, 3000);
      
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Allocation failed';
      toast.error(errorMsg);
      setSuccessMessage('');
      setShowSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  const handleCloseSuccess = () => {
    setShowSuccess(false);
    router.push('/allocations');
  };

  if (fetching) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-64">
          <LoadingSpinner size="lg" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Allocate Seat</h1>
        
        {/* Success Message Modal/Popup */}
        {showSuccess && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center">
            <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full mx-4 p-6 animate-slide-up">
              <div className="text-center">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
                  <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Allocation Successful!</h3>
                <p className="text-sm text-gray-500 mb-4">{successMessage}</p>
                
                {allocatedData && allocatedData.admissionNumber && (
                  <div className="bg-gray-50 rounded-lg p-3 mb-4">
                    <p className="text-xs text-gray-500">Admission Number</p>
                    <p className="text-sm font-mono font-bold text-blue-600">{allocatedData.admissionNumber}</p>
                  </div>
                )}
                
                <div className="flex justify-center space-x-3">
                  <button
                    onClick={handleCloseSuccess}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    View Allocations
                  </button>
                  <button
                    onClick={() => setShowSuccess(false)}
                    className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  >
                    Stay Here
                  </button>
                </div>
                <p className="text-xs text-gray-400 mt-3">Redirecting in 3 seconds...</p>
              </div>
            </div>
          </div>
        )}
        
        {error && <ErrorMessage message={error} onRetry={fetchData} />}
        
        <AllocationForm
          programs={programs}
          applicants={applicants}
          onSubmit={handleSubmit}
          isLoading={loading}
        />
      </div>
    </Layout>
  );
}