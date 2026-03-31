
"use client"
import React, { useEffect, useState } from 'react';
import Layout from '@/components/layout/layout';
import StatsCard from '@/components/Dashboard/StatsCard';
import QuotaChart from '@/components/Dashboard/QuotaChart';
import FeePendingList from '@/components/Dashboard/FeePendingList';
import LoadingSpinner from '@/components/Common/LoadingSpinner';
import ErrorMessage from '@/components/Common/ErrorMessage';
import { dashboardService } from '@/services/dashboardService';
import { DashboardStats, SeatMatrix, Quota } from '@/types/index'
import toast from 'react-hot-toast';

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await dashboardService.getStats();
      if (response.success && response.data) {
        setStats(response.data);
      } else {
        setError('Failed to fetch dashboard stats');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      toast.error('Failed to fetch dashboard stats');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center items-center h-64">
          <LoadingSpinner size="lg" />
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <ErrorMessage message={error} onRetry={fetchDashboardStats} />
      </Layout>
    );
  }

  const chartData = stats?.quotaStats
    ? Object.entries(stats.quotaStats).map(([name, data]) => ({
        name,
        value: data.filled,
        total: data.total,
      }))
    : [];

  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatsCard
            title="Total Intake"
            value={stats?.totalIntake || 0}
            icon={<span className="text-2xl">📊</span>}
            color="blue"
          />
          <StatsCard
            title="Total Admitted"
            value={stats?.totalAdmitted || 0}
            icon={<span className="text-2xl">👥</span>}
            color="green"
          />
          <StatsCard
            title="Remaining Seats"
            value={stats?.remainingSeats || 0}
            icon={<span className="text-2xl">🎓</span>}
            color="yellow"
          />
          <StatsCard
            title="Pending Documents"
            value={stats?.pendingDocuments || 0}
            icon={<span className="text-2xl">📄</span>}
            color="red"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <QuotaChart data={chartData} />
          <FeePendingList fees={stats?.feePending || []} />
        </div>

        {/* Seat Matrix Details */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Seat Matrix Overview</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Program
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Quota
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total Seats
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Filled Seats
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Remaining
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {stats?.seatMatrices?.map((matrix: SeatMatrix) => (
                  <React.Fragment key={matrix._id}>
                    {matrix.quotas.map((quota: Quota, idx: number) => (
                      <tr key={`${matrix._id}-${idx}`}>
                        {idx === 0 && (
                          <td
                            rowSpan={matrix.quotas.length}
                            className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900"
                          >
                            {typeof matrix.program !== 'string' && matrix.program.name}
                          </td>
                        )}
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {quota.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {quota.totalSeats}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {quota.filledSeats}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {quota.totalSeats - quota.filledSeats}
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
}