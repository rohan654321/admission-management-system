// types/index.ts

export interface Institution {
  _id: string;
  name: string;
  code: string;
  address?: string;
  contactEmail?: string;
  contactPhone?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Campus {
  _id: string;
  name: string;
  code: string;
  institution: Institution | string;
  address?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Department {
  _id: string;
  name: string;
  code: string;
  campus: Campus | string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Program {
  _id: string;
  name: string;
  code: string;
  department: Department | string;
  courseType: 'UG' | 'PG';
  entryType: 'Regular' | 'Lateral';
  duration: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AcademicYear {
  _id: string;
  year: string;
  startDate?: string;
  endDate?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Quota {
  name: 'KCET' | 'COMEDK' | 'Management';
  totalSeats: number;
  filledSeats: number;
}

export interface SeatMatrix {
  _id: string;
  program: Program | string;
  academicYear: AcademicYear | string;
  quotas: Quota[];
  totalIntake: number;
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  street?: string;
  city?: string;
  state?: string;
  pincode?: string;
}

export interface Applicant {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  dateOfBirth?: string;
  category: 'General' | 'OBC' | 'SC' | 'ST';
  marks: number;
  documents: {
    status: 'Pending' | 'Submitted' | 'Verified';
    submittedDate?: string;
    verifiedDate?: string;
    remarks?: string;
  };
  address?: Address;
  createdAt: string;
  updatedAt: string;
}

export interface Admission {
  _id: string;
  applicant: Applicant | string;
  program: Program | string;
  academicYear: AcademicYear | string;
  quota: {
    name: 'KCET' | 'COMEDK' | 'Management';
    allotmentNumber?: string;
  };
  admissionNumber?: string;
  feeStatus: 'Pending' | 'Paid';
  status: 'Allocated' | 'Confirmed' | 'Cancelled';
  allocatedDate: string;
  confirmedDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardStats {
  totalIntake: number;
  totalAdmitted: number;
  remainingSeats: number;
  quotaStats: {
    KCET: { total: number; filled: number };
    COMEDK: { total: number; filled: number };
    Management: { total: number; filled: number };
  };
  pendingDocuments: number;
  feePending: Admission[];
  seatMatrices: SeatMatrix[];
}

export interface QuotaUtilization {
  program: string;
  quotas: Array<{
    name: string;
    total: number;
    filled: number;
    remaining: number;
    percentage: number;
  }>;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  totalPages?: number;
  currentPage?: number;
  total?: number;
}

export interface ApplicantFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  category: 'General' | 'OBC' | 'SC' | 'ST';
  marks: number;
  address: Address;
}

export interface AllocationFormData {
  applicantId: string;
  programId: string;
  quotaName: 'KCET' | 'COMEDK' | 'Management';
  allotmentNumber?: string;
  allocationType: 'government' | 'management';
}