import { createContext, useContext, useReducer, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Job, JobFilters, PaginatedResponse } from '../types';
import { jobService } from '../services/jobService';

interface JobState {
  jobs: Job[];
  selectedJob: Job | null;
  filters: JobFilters;
  loading: boolean;
  error: string | null;
  pagination: {
    currentPage: number;
    totalPages: number;
    total: number;
    limit: number;
  };
}

type JobAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_JOBS'; payload: PaginatedResponse<Job> }
  | { type: 'SET_SELECTED_JOB'; payload: Job | null }
  | { type: 'SET_FILTERS'; payload: Partial<JobFilters> }
  | { type: 'RESET_FILTERS' };

const initialState: JobState = {
  jobs: [],
  selectedJob: null,
  filters: {
    search: '',
    category: '',
    location: '',
    experienceLevel: '',
    isRemote: undefined,
  },
  loading: false,
  error: null,
  pagination: {
    currentPage: 1,
    totalPages: 1,
    total: 0,
    limit: 10,
  },
};

function jobReducer(state: JobState, action: JobAction): JobState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'SET_JOBS':
      return {
        ...state,
        jobs: action.payload.data,
        pagination: {
          currentPage: action.payload.page,
          totalPages: action.payload.totalPages,
          total: action.payload.total,
          limit: action.payload.limit,
        },
        loading: false,
        error: null,
      };
    case 'SET_SELECTED_JOB':
      return { ...state, selectedJob: action.payload };
    case 'SET_FILTERS':
      return {
        ...state,
        filters: { ...state.filters, ...action.payload },
        pagination: { ...state.pagination, currentPage: 1 }, // Reset to first page when filters change
      };
    case 'RESET_FILTERS':
      return {
        ...state,
        filters: initialState.filters,
        pagination: { ...state.pagination, currentPage: 1 },
      };
    default:
      return state;
  }
}

interface JobContextType {
  state: JobState;
  fetchJobs: (page?: number) => Promise<void>;
  fetchJobById: (id: string) => Promise<void>;
  updateFilters: (filters: Partial<JobFilters>) => void;
  resetFilters: () => void;
  setSelectedJob: (job: Job | null) => void;
}

const JobContext = createContext<JobContextType | undefined>(undefined);

export function JobProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(jobReducer, initialState);

  const fetchJobs = async (page = 1) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'SET_ERROR', payload: null });

    try {
      const response = await jobService.getJobs(state.filters, page, state.pagination.limit);
      
      if (response.success) {
        dispatch({ type: 'SET_JOBS', payload: response.data });
      } else {
        dispatch({ type: 'SET_ERROR', payload: response.message || 'Failed to fetch jobs' });
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'An error occurred while fetching jobs' });
    }
  };

  const fetchJobById = async (id: string) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'SET_ERROR', payload: null });

    try {
      const response = await jobService.getJobById(id);
      
      if (response.success && response.data) {
        dispatch({ type: 'SET_SELECTED_JOB', payload: response.data });
      } else {
        dispatch({ type: 'SET_ERROR', payload: 'Job not found' });
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'An error occurred while fetching the job' });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const updateFilters = (filters: Partial<JobFilters>) => {
    dispatch({ type: 'SET_FILTERS', payload: filters });
  };

  const resetFilters = () => {
    dispatch({ type: 'RESET_FILTERS' });
  };

  const setSelectedJob = (job: Job | null) => {
    dispatch({ type: 'SET_SELECTED_JOB', payload: job });
  };

  // Fetch jobs when filters change
  useEffect(() => {
    fetchJobs(1);
  }, [state.filters]);

  const contextValue: JobContextType = {
    state,
    fetchJobs,
    fetchJobById,
    updateFilters,
    resetFilters,
    setSelectedJob,
  };

  return (
    <JobContext.Provider value={contextValue}>
      {children}
    </JobContext.Provider>
  );
}

export function useJobs() {
  const context = useContext(JobContext);
  if (context === undefined) {
    throw new Error('useJobs must be used within a JobProvider');
  }
  return context;
}
