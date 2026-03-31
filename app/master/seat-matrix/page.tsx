'use client';

import React, { useEffect, useState } from 'react';
import Layout from '@/components/layout/layout';
import LoadingSpinner from '@/components/Common/LoadingSpinner';
import ErrorMessage from '@/components/Common/ErrorMessage';
import { masterService } from '@/services/masterService';
import { SeatMatrix, Program, AcademicYear } from '@/types';
import toast from 'react-hot-toast';

export default function SeatMatrixPage() {
  const [seatMatrices, setSeatMatrices] = useState<SeatMatrix[]>([]);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [academicYears, setAcademicYears] = useState<AcademicYear[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    program: '',
    academicYear: '',
    totalIntake: 0,
    quotas: [
      { name: 'KCET' as const, totalSeats: 0, filledSeats: 0 },
      { name: 'COMEDK' as const, totalSeats: 0, filledSeats: 0 },
      { name: 'Management' as const, totalSeats: 0, filledSeats: 0 },
    ],
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [matricesRes, programsRes, yearsRes] = await Promise.all([
        masterService.getSeatMatrices(),
        masterService.getPrograms(),
        masterService.getAcademicYears(),
      ]);

      if (matricesRes.success && matricesRes.data) {
        setSeatMatrices(matricesRes.data);
      }
      if (programsRes.success && programsRes.data) {
        setPrograms(programsRes.data);
      }
      if (yearsRes.success && yearsRes.data) {
        setAcademicYears(yearsRes.data);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      toast.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate total seats equal total intake
    const totalQuotaSeats = formData.quotas.reduce((sum, q) => sum + q.totalSeats, 0);
    if (totalQuotaSeats !== formData.totalIntake) {
      toast.error(`Total quota seats (${totalQuotaSeats}) must equal total intake (${formData.totalIntake})`);
      return;
    }

    try {
      await masterService.createSeatMatrix(formData);
      toast.success('Seat matrix created successfully');
      setShowModal(false);
      setFormData({
        program: '',
        academicYear: '',
        totalIntake: 0,
        quotas: [
          { name: 'KCET' as const, totalSeats: 0, filledSeats: 0 },
          { name: 'COMEDK' as const, totalSeats: 0, filledSeats: 0 },
          { name: 'Management' as const, totalSeats: 0, filledSeats: 0 },
        ],
      });
      fetchData();
    } catch (error) {
      toast.error('Failed to create seat matrix');
    }
  };

  const updateQuota = (index: number, value: number) => {
    const newQuotas = [...formData.quotas];
    newQuotas[index].totalSeats = value;
    setFormData({ ...formData, quotas: newQuotas });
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

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Seat Matrix</h1>
            <p className="mt-1 text-sm text-gray-500">Manage seat allocation for programs</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          >
            + New Seat Matrix
          </button>
        </div>

        {error && <ErrorMessage message={error} onRetry={fetchData} />}

        <div className="grid grid-cols-1 gap-6">
          {seatMatrices.map((matrix) => (
            <div key={matrix._id} className="bg-white shadow-md rounded-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {typeof matrix.program !== 'string' && matrix.program?.name}
                  </h3>
                  <p className="text-sm text-gray-500">
                    Academic Year: {typeof matrix.academicYear !== 'string' && matrix.academicYear?.year}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Total Intake</p>
                  <p className="text-2xl font-bold text-gray-900">{matrix.totalIntake}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                {matrix.quotas.map((quota) => (
                  <div key={quota.name} className="border rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">{quota.name}</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Total Seats:</span>
                        <span className="font-medium">{quota.totalSeats}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Filled Seats:</span>
                        <span className="font-medium text-green-600">{quota.filledSeats}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Remaining:</span>
                        <span className="font-medium text-blue-600">
                          {quota.totalSeats - quota.filledSeats}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{
                            width: `${(quota.filledSeats / quota.totalSeats) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {seatMatrices.length === 0 && (
            <div className="bg-white shadow-md rounded-lg p-12 text-center">
              <p className="text-gray-500">No seat matrices found. Create one to get started.</p>
            </div>
          )}
        </div>

        {/* Modal for creating seat matrix */}
        {showModal && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-md bg-white">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium text-gray-900">Create Seat Matrix</h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-500"
                >
                  ×
                </button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Program *
                    </label>
                    <select
                      required
                      value={formData.program}
                      onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    >
                      <option value="">Select Program</option>
                      {programs.map((program) => (
                        <option key={program._id} value={program._id}>
                          {program.name} ({program.courseType} - {program.entryType})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Academic Year *
                    </label>
                    <select
                      required
                      value={formData.academicYear}
                      onChange={(e) => setFormData({ ...formData, academicYear: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    >
                      <option value="">Select Academic Year</option>
                      {academicYears.map((year) => (
                        <option key={year._id} value={year._id}>
                          {year.year}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Total Intake *
                    </label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={formData.totalIntake}
                      onChange={(e) => setFormData({ ...formData, totalIntake: parseInt(e.target.value) })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    />
                  </div>

                  <div className="border-t pt-4">
                    <h4 className="font-medium text-gray-900 mb-3">Quota Distribution</h4>
                    <div className="space-y-3">
                      {formData.quotas.map((quota, index) => (
                        <div key={quota.name} className="grid grid-cols-2 gap-4">
                          <label className="text-sm font-medium text-gray-700">
                            {quota.name} Seats
                          </label>
                          <input
                            type="number"
                            min="0"
                            value={quota.totalSeats}
                            onChange={(e) => updateQuota(index, parseInt(e.target.value))}
                            className="px-3 py-2 border border-gray-300 rounded-md"
                          />
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 p-3 bg-gray-50 rounded-md">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">Total Quota Seats:</span>
                        <span>{formData.quotas.reduce((sum, q) => sum + q.totalSeats, 0)}</span>
                      </div>
                      <div className="flex justify-between text-sm mt-1">
                        <span className="font-medium">Total Intake:</span>
                        <span>{formData.totalIntake}</span>
                      </div>
                      {formData.quotas.reduce((sum, q) => sum + q.totalSeats, 0) !== formData.totalIntake && (
                        <p className="text-red-600 text-xs mt-2">
                          Warning: Total quota seats must equal total intake
                        </p>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex justify-end space-x-3 mt-6">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Create
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}