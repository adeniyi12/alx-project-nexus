import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useJobs } from '../contexts/JobContext';
import { JobCard } from './JobCard';
import { LoadingSpinner } from './LoadingSpinner';
import { ErrorMessage } from './ErrorMessage';
import type { Job } from '../types';

interface JobListProps {
  onJobSelect: (job: Job) => void;
}

export function JobList({ onJobSelect }: JobListProps) {
  const { state, fetchJobs } = useJobs();
  const { jobs, loading, error, pagination } = state;

  const handlePageChange = (page: number) => {
    fetchJobs(page);
  };

  if (loading) {
    return <LoadingSpinner text="Finding the perfect jobs for you..." />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={() => fetchJobs()} />;
  }

  if (jobs.length === 0) {
    return (
      <div className="text-center py-16 animate-fade-in">
        <div className="flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4">
          <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">No jobs found</h3>
        <p className="text-gray-600 text-sm max-w-md mx-auto leading-relaxed">
          We couldn't find any jobs matching your criteria. Try adjusting your filters or search terms to discover more opportunities.
        </p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Results Summary */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <p className="text-gray-600 text-sm mb-2 sm:mb-0">
            Showing <span className="font-medium">{((pagination.currentPage - 1) * pagination.limit) + 1}</span> to{' '}
            <span className="font-medium">{Math.min(pagination.currentPage * pagination.limit, pagination.total)}</span> of{' '}
            <span className="font-medium">{pagination.total}</span> jobs
          </p>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <span>Sort by:</span>
            <select className="border-0 bg-transparent text-gray-700 font-medium focus:ring-0 cursor-pointer">
              <option>Most Recent</option>
              <option>Salary: High to Low</option>
              <option>Salary: Low to High</option>
              <option>Company A-Z</option>
            </select>
          </div>
        </div>
      </div>

      {/* Job Cards */}
      <div className="space-y-6 mb-8">
        {jobs.map((job, index) => (
          <div key={job.id} style={{ animationDelay: `${index * 0.1}s` }}>
            <JobCard
              job={job}
              onClick={onJobSelect}
            />
          </div>
        ))}
      </div>

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => handlePageChange(pagination.currentPage - 1)}
              disabled={pagination.currentPage === 1}
              className="flex items-center px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Previous
            </button>
            
            <div className="flex items-center space-x-1">
              {Array.from({ length: pagination.totalPages }, (_, i) => i + 1)
                .filter(page => {
                  const current = pagination.currentPage;
                  return page === 1 || page === pagination.totalPages || 
                         (page >= current - 1 && page <= current + 1);
                })
                .map((page, index, array) => (
                  <React.Fragment key={page}>
                    {index > 0 && array[index - 1] !== page - 1 && (
                      <span className="px-2 py-1 text-gray-500">...</span>
                    )}
                    <button
                      onClick={() => handlePageChange(page)}
                      className={`px-3 py-2 text-sm font-medium rounded-md ${
                        page === pagination.currentPage
                          ? 'bg-primary-600 text-white'
                          : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {page}
                    </button>
                  </React.Fragment>
                ))}
            </div>
            
            <button
              onClick={() => handlePageChange(pagination.currentPage + 1)}
              disabled={pagination.currentPage === pagination.totalPages}
              className="flex items-center px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
              <ChevronRight className="h-4 w-4 ml-1" />
            </button>
          </div>
          
          <div className="text-sm text-gray-500">
            Page {pagination.currentPage} of {pagination.totalPages}
          </div>
        </div>
      )}
    </div>
  );
}
