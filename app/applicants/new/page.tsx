"use client";

export const dynamic = "force-dynamic";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Layout from '@/components/layout/layout';
import ApplicantForm from '@/components/Applicants/ApplicantForm';
import { applicantService } from '@/services/applicantService';
import { ApplicantFormData } from '@/types/index';
import toast from 'react-hot-toast';

export default function NewApplicant() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (data: ApplicantFormData) => {
    try {
      setLoading(true);
      await applicantService.createApplicant(data);
      toast.success('Applicant created successfully');
      router.push('/applicants');
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Failed to create applicant'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">
          Register New Applicant
        </h1>
        <ApplicantForm onSubmit={handleSubmit} isLoading={loading} />
      </div>
    </Layout>
  );
}