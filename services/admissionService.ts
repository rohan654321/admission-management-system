import api from './api';
import { Admission, ApiResponse } from '../types';

export const admissionService = {
  getAdmissions: async (params?: {
    page?: number;
    limit?: number;
    status?: string;
    feeStatus?: string;
  }): Promise<ApiResponse<Admission[]>> => {
    const response = await api.get<Admission[]>('/admissions', { params });
    return response.data;
  },
  
  getAdmissionById: async (id: string): Promise<ApiResponse<Admission>> => {
    const response = await api.get<Admission>(`/admissions/${id}`);
    return response.data;
  },
  
  updateFeeStatus: async (id: string, feeStatus: 'Pending' | 'Paid'): Promise<ApiResponse<Admission>> => {
    const response = await api.put<Admission>(`/admissions/${id}/fee`, { feeStatus });
    return response.data;
  },
};