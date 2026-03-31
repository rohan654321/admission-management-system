import api from './api';
import { DashboardStats, QuotaUtilization, ApiResponse } from '../types';

export const dashboardService = {
  getStats: async (): Promise<ApiResponse<DashboardStats>> => {
    const response = await api.get<DashboardStats>('/dashboard/stats');
    return response.data;
  },
  
  getQuotaUtilization: async (): Promise<ApiResponse<QuotaUtilization[]>> => {
    const response = await api.get<QuotaUtilization[]>('/dashboard/quota-utilization');
    return response.data;
  },
};