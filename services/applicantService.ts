import api from './api';
import { Applicant, ApiResponse } from '../types';

export const applicantService = {
  getApplicants: async (params?: {
    page?: number;
    limit?: number;
    status?: string;
  }): Promise<ApiResponse<Applicant[]>> => {
    const response = await api.get<Applicant[]>('/applicants', { params });
    return response.data;
  },
  
  getApplicantById: async (id: string): Promise<ApiResponse<Applicant>> => {
    const response = await api.get<Applicant>(`/applicants/${id}`);
    return response.data;
  },
  
  createApplicant: async (data: Partial<Applicant>): Promise<ApiResponse<Applicant>> => {
    const response = await api.post<Applicant>('/applicants', data);
    return response.data;
  },
  
  updateApplicant: async (id: string, data: Partial<Applicant>): Promise<ApiResponse<Applicant>> => {
    const response = await api.put<Applicant>(`/applicants/${id}`, data);
    return response.data;
  },
  
  updateDocumentStatus: async (id: string, status: string): Promise<ApiResponse<Applicant>> => {
    const response = await api.put<Applicant>(`/applicants/${id}/documents`, { status });
    return response.data;
  },
};