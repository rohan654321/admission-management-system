import api from './api';
import { Admission, ApiResponse } from '../types';

// Government allocation request payload
export interface GovernmentAllocationRequest {
  applicantId: string;
  programId: string;
  quotaName: 'KCET' | 'COMEDK';
  allotmentNumber: string;
}

// Management allocation request payload
export interface ManagementAllocationRequest {
  applicantId: string;
  programId: string;
  quotaName: 'Management';
}

// Allocation response with seat details
export interface AllocationResponse extends Admission {
  seatAvailability: {
    quotaName: string;
    totalSeats: number;
    filledSeats: number;
    remainingSeats: number;
  };
  allocationStatus: 'success' | 'failed';
  allocationMessage: string;
}

// Bulk allocation request
export interface BulkAllocationRequest {
  allocations: Array<{
    applicantId: string;
    programId: string;
    quotaName: 'KCET' | 'COMEDK' | 'Management';
    allotmentNumber?: string;
  }>;
}

// Allocation validation result
export interface AllocationValidationResult {
  isValid: boolean;
  errors: string[];
  seatAvailability?: {
    quotaName: string;
    totalSeats: number;
    filledSeats: number;
    remainingSeats: number;
  };
}

export const allocationService = {
  /**
   * Allocate a seat under government quota (KCET or COMEDK)
   * @param data - Government allocation request data
   * @returns Promise with admission details
   */
  allocateGovernment: async (
    data: GovernmentAllocationRequest
  ): Promise<ApiResponse<AllocationResponse>> => {
    try {
      const response = await api.post<AllocationResponse>(
        '/allocations/government',
        data
      );
      return response.data;
    } catch (error: any) {
      console.error('Government allocation error:', error);
      throw error;
    }
  },

  /**
   * Allocate a seat under management quota
   * @param data - Management allocation request data
   * @returns Promise with admission details
   */
  allocateManagement: async (
    data: ManagementAllocationRequest
  ): Promise<ApiResponse<AllocationResponse>> => {
    try {
      const response = await api.post<AllocationResponse>(
        '/allocations/management',
        data
      );
      return response.data;
    } catch (error: any) {
      console.error('Management allocation error:', error);
      throw error;
    }
  },

  /**
   * Check seat availability before allocation
   * @param programId - Program ID
   * @param quotaName - Quota name (KCET, COMEDK, Management)
   * @returns Promise with seat availability details
   */
  checkSeatAvailability: async (
    programId: string,
    quotaName: 'KCET' | 'COMEDK' | 'Management'
  ): Promise<ApiResponse<AllocationValidationResult>> => {
    try {
      const response = await api.get<AllocationValidationResult>(
        `/allocations/check-availability/${programId}/${quotaName}`
      );
      return response.data;
    } catch (error: any) {
      console.error('Seat availability check error:', error);
      throw error;
    }
  },

  /**
   * Validate allocation before processing
   * @param applicantId - Applicant ID
   * @param programId - Program ID
   * @param quotaName - Quota name
   * @returns Promise with validation result
   */
  validateAllocation: async (
    applicantId: string,
    programId: string,
    quotaName: 'KCET' | 'COMEDK' | 'Management'
  ): Promise<ApiResponse<AllocationValidationResult>> => {
    try {
      const response = await api.post<AllocationValidationResult>(
        '/allocations/validate',
        {
          applicantId,
          programId,
          quotaName,
        }
      );
      return response.data;
    } catch (error: any) {
      console.error('Allocation validation error:', error);
      throw error;
    }
  },

  /**
   * Bulk allocate seats (admin only)
   * @param data - Bulk allocation request
   * @returns Promise with bulk allocation results
   */
  bulkAllocate: async (
    data: BulkAllocationRequest
  ): Promise<ApiResponse<AllocationResponse[]>> => {
    try {
      const response = await api.post<AllocationResponse[]>(
        '/allocations/bulk',
        data
      );
      return response.data;
    } catch (error: any) {
      console.error('Bulk allocation error:', error);
      throw error;
    }
  },

  /**
   * Cancel an allocated seat
   * @param admissionId - Admission ID to cancel
   * @param reason - Reason for cancellation
   * @returns Promise with cancellation result
   */
  cancelAllocation: async (
    admissionId: string,
    reason: string
  ): Promise<ApiResponse<{ success: boolean; message: string }>> => {
    try {
      const response = await api.post<{ success: boolean; message: string }>(
        `/allocations/cancel/${admissionId}`,
        { reason }
      );
      return response.data;
    } catch (error: any) {
      console.error('Allocation cancellation error:', error);
      throw error;
    }
  },

  /**
   * Get allocation history for an applicant
   * @param applicantId - Applicant ID
   * @returns Promise with allocation history
   */
  getAllocationHistory: async (
    applicantId: string
  ): Promise<ApiResponse<Admission[]>> => {
    try {
      const response = await api.get<Admission[]>(
        `/allocations/history/${applicantId}`
      );
      return response.data;
    } catch (error: any) {
      console.error('Allocation history fetch error:', error);
      throw error;
    }
  },

  /**
   * Get allocation statistics by program and quota
   * @param programId - Program ID (optional)
   * @returns Promise with allocation statistics
   */
  getAllocationStats: async (
    programId?: string
  ): Promise<
    ApiResponse<{
      totalAllocated: number;
      totalConfirmed: number;
      pendingFee: number;
      quotaWiseStats: Record<
        string,
        {
          total: number;
          allocated: number;
          confirmed: number;
          pendingFee: number;
        }
      >;
      programWiseStats: Array<{
        programName: string;
        allocated: number;
        confirmed: number;
      }>;
    }>
  > => {
    try {
      const url = programId
        ? `/allocations/stats/${programId}`
        : '/allocations/stats';
      const response = await api.get(url);
      return response.data;
    } catch (error: any) {
      console.error('Allocation stats fetch error:', error);
      throw error;
    }
  },

  /**
   * Generate allocation report
   * @param params - Report parameters
   * @returns Promise with report data
   */
  generateAllocationReport: async (params: {
    startDate?: string;
    endDate?: string;
    programId?: string;
    quotaName?: string;
    format?: 'json' | 'csv' | 'pdf';
  }): Promise<ApiResponse<any>> => {
    try {
      const response = await api.get('/allocations/report', { params });
      return response.data;
    } catch (error: any) {
      console.error('Allocation report generation error:', error);
      throw error;
    }
  },

  /**
   * Export allocation data to CSV
   * @param params - Export parameters
   * @returns Promise with CSV data blob
   */
  exportAllocationsToCSV: async (params: {
    programId?: string;
    quotaName?: string;
    status?: string;
  }): Promise<Blob> => {
    try {
      const response = await api.get<Blob>('/allocations/export/csv', {
        params,
        responseType: 'blob',
      });
      return response.data as unknown as Blob;
    } catch (error: any) {
      console.error('CSV export error:', error);
      throw error;
    }
  },

  /**
   * Get available quotas for a program
   * @param programId - Program ID
   * @returns Promise with available quotas
   */
  getAvailableQuotas: async (
    programId: string
  ): Promise<
    ApiResponse<
      Array<{
        name: string;
        totalSeats: number;
        filledSeats: number;
        availableSeats: number;
        isAvailable: boolean;
      }>
    >
  > => {
    try {
      const response = await api.get(`/allocations/quotas/${programId}`);
      return response.data;
    } catch (error: any) {
      console.error('Available quotas fetch error:', error);
      throw error;
    }
  },

  /**
   * Waitlist allocation
   * @param data - Waitlist request data
   * @returns Promise with waitlist result
   */
  addToWaitlist: async (data: {
    applicantId: string;
    programId: string;
    quotaName: string;
    priority: number;
  }): Promise<
    ApiResponse<{
      waitlistId: string;
      position: number;
      estimatedWaitTime?: string;
    }>
  > => {
    try {
      const response = await api.post('/allocations/waitlist', data);
      return response.data;
    } catch (error: any) {
      console.error('Waitlist addition error:', error);
      throw error;
    }
  },

  /**
   * Process waitlist for a program
   * @param programId - Program ID
   * @param quotaName - Quota name
   * @param numberOfSeats - Number of seats to process
   * @returns Promise with processing result
   */
  processWaitlist: async (
    programId: string,
    quotaName: string,
    numberOfSeats: number
  ): Promise<
    ApiResponse<{
      processedCount: number;
      allocatedApplicants: Array<{
        applicantId: string;
        admissionId: string;
      }>;
    }>
  > => {
    try {
      const response = await api.post('/allocations/waitlist/process', {
        programId,
        quotaName,
        numberOfSeats,
      });
      return response.data;
    } catch (error: any) {
      console.error('Waitlist processing error:', error);
      throw error;
    }
  },
};

// Helper function to format allocation number
export const formatAllocationNumber = (
  institutionCode: string,
  year: string,
  programCode: string,
  quotaCode: string,
  sequence: number
): string => {
  return `${institutionCode}/${year}/${programCode}/${quotaCode}/${sequence
    .toString()
    .padStart(4, '0')}`;
};

// Helper function to parse allocation number
export const parseAllocationNumber = (
  allocationNumber: string
): {
  institutionCode: string;
  year: string;
  programCode: string;
  quotaCode: string;
  sequence: number;
} | null => {
  const parts = allocationNumber.split('/');
  if (parts.length !== 5) return null;
  
  return {
    institutionCode: parts[0],
    year: parts[1],
    programCode: parts[2],
    quotaCode: parts[3],
    sequence: parseInt(parts[4], 10),
  };
};

// Helper function to validate if applicant is eligible for allocation
export const isApplicantEligibleForAllocation = (
  applicantMarks: number,
  programMinMarks: number,
  hasPendingDocuments: boolean
): boolean => {
  if (hasPendingDocuments) return false;
  if (applicantMarks < programMinMarks) return false;
  return true;
};

// Helper function to calculate remaining seats percentage
export const calculateRemainingPercentage = (
  totalSeats: number,
  filledSeats: number
): number => {
  if (totalSeats === 0) return 0;
  return ((totalSeats - filledSeats) / totalSeats) * 100;
};

// Helper function to check if quota is full
export const isQuotaFull = (totalSeats: number, filledSeats: number): boolean => {
  return filledSeats >= totalSeats;
};

// Helper function to get quota color based on fill percentage
export const getQuotaStatusColor = (
  totalSeats: number,
  filledSeats: number
): 'green' | 'yellow' | 'red' => {
  const percentage = (filledSeats / totalSeats) * 100;
  if (percentage < 70) return 'green';
  if (percentage < 90) return 'yellow';
  return 'red';
};