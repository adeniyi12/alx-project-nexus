export type ExperienceLevel = 'Entry-Level' | 'Mid-Level' | 'Senior';

export type JobCategory = 
  | 'Software Engineering'
  | 'Data Science'
  | 'Product Management'
  | 'Design'
  | 'Marketing'
  | 'Sales'
  | 'Customer Success'
  | 'Operations'
  | 'Finance'
  | 'Human Resources';

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  category: JobCategory;
  experienceLevel: ExperienceLevel;
  salary?: {
    min: number;
    max: number;
    currency: string;
  };
  description: string;
  requirements: string[];
  benefits: string[];
  postedDate: string;
  applicationDeadline?: string;
  isRemote: boolean;
  companyLogo?: string;
  tags: string[];
}

export interface JobFilters {
  search: string;
  category: JobCategory | '';
  location: string;
  experienceLevel: ExperienceLevel | '';
  isRemote?: boolean;
}

export interface JobApplication {
  id: string;
  jobId: string;
  applicantName: string;
  email: string;
  phone: string;
  resume: File | null;
  coverLetter: string;
  submittedAt: string;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
