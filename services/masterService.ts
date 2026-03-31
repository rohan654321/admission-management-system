import api from './api';
import { 
  Institution, 
  Campus, 
  Department, 
  Program, 
  AcademicYear, 
  SeatMatrix,
  ApiResponse 
} from '../types';

export const masterService = {
  // Institutions
  getInstitutions: async (): Promise<ApiResponse<Institution[]>> => {
    const response = await api.get<Institution[]>('/master/institutions');
    return response.data;
  },
  
  createInstitution: async (data: Partial<Institution>): Promise<ApiResponse<Institution>> => {
    const response = await api.post<Institution>('/master/institutions', data);
    return response.data;
  },
  
  updateInstitution: async (id: string, data: Partial<Institution>): Promise<ApiResponse<Institution>> => {
    const response = await api.put<Institution>(`/master/institutions/${id}`, data);
    return response.data;
  },

  deleteInstitution: async (id: string): Promise<ApiResponse<any>> => {
    const response = await api.delete(`/master/institutions/${id}`);
    return response.data;
  },
  
  // Campuses
  getCampuses: async (): Promise<ApiResponse<Campus[]>> => {
    const response = await api.get<Campus[]>('/master/campuses');
    return response.data;
  },
  
  createCampus: async (data: Partial<Campus>): Promise<ApiResponse<Campus>> => {
    const response = await api.post<Campus>('/master/campuses', data);
    return response.data;
  },
  
  // Departments
  getDepartments: async (): Promise<ApiResponse<Department[]>> => {
    const response = await api.get<Department[]>('/master/departments');
    return response.data;
  },
  
  createDepartment: async (data: Partial<Department>): Promise<ApiResponse<Department>> => {
    const response = await api.post<Department>('/master/departments', data);
    return response.data;
  },
  
  // Programs
  getPrograms: async (): Promise<ApiResponse<Program[]>> => {
    const response = await api.get<Program[]>('/master/programs');
    return response.data;
  },
  
  createProgram: async (data: Partial<Program>): Promise<ApiResponse<Program>> => {
    const response = await api.post<Program>('/master/programs', data);
    return response.data;
  },
  
  // Academic Years
  getAcademicYears: async (): Promise<ApiResponse<AcademicYear[]>> => {
    const response = await api.get<AcademicYear[]>('/master/academic-years');
    return response.data;
  },
  
  createAcademicYear: async (data: Partial<AcademicYear>): Promise<ApiResponse<AcademicYear>> => {
    const response = await api.post<AcademicYear>('/master/academic-years', data);
    return response.data;
  },
  
  // Seat Matrices
  getSeatMatrices: async (): Promise<ApiResponse<SeatMatrix[]>> => {
    const response = await api.get<SeatMatrix[]>('/master/seat-matrices');
    return response.data;
  },
  
  createSeatMatrix: async (data: Partial<SeatMatrix>): Promise<ApiResponse<SeatMatrix>> => {
    const response = await api.post<SeatMatrix>('/master/seat-matrices', data);
    return response.data;
  },
  
  updateSeatMatrix: async (id: string, data: Partial<SeatMatrix>): Promise<ApiResponse<SeatMatrix>> => {
    const response = await api.put<SeatMatrix>(`/master/seat-matrices/${id}`, data);
    return response.data;
  },
};