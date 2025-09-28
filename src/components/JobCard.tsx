import { MapPin, DollarSign, Building, Tag } from 'lucide-react';
import type { Job } from '../types';

interface JobCardProps {
  job: Job;
  onClick: (job: Job) => void;
}

export function JobCard({ job, onClick }: JobCardProps) {
  const formatSalary = (salary: Job['salary']) => {
    if (!salary) return null;
    return `$${salary.min.toLocaleString()} - $${salary.max.toLocaleString()}`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
    return `${Math.ceil(diffDays / 30)} months ago`;
  };

  return (
    <div
      className="card-interactive group relative border-l-4 border-l-transparent hover:border-l-primary-500 animate-fade-in"
      onClick={() => onClick(job)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick(job);
        }
      }}
    >
      <div className="flex justify-between items-start mb-5">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors duration-200 line-clamp-2">
            {job.title}
          </h3>
          <div className="flex items-center text-gray-600 mb-3">
            <div className="flex items-center justify-center w-8 h-8 bg-gray-100 rounded-lg mr-3 group-hover:bg-primary-50 transition-colors duration-200">
              <Building className="h-4 w-4 text-gray-500 group-hover:text-primary-600" />
            </div>
            <div>
              <span className="text-sm font-medium text-gray-900">{job.company}</span>
              <div className="flex items-center mt-0.5">
                <MapPin className="h-3 w-3 text-gray-400 mr-1" />
                <span className="text-xs text-gray-500">{job.location}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-end space-y-2 ml-4">
          {job.isRemote && (
            <span className="badge-success">
              Remote
            </span>
          )}
          <span className="text-xs text-gray-400">
            {formatDate(job.postedDate)}
          </span>
        </div>
      </div>

      {/* Salary and Experience Info */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          {job.salary && (
            <div className="flex items-center text-gray-600">
              <DollarSign className="h-4 w-4 mr-1.5 text-green-500" />
              <span className="text-sm font-medium text-gray-900">{formatSalary(job.salary)}</span>
            </div>
          )}
          <div className="flex items-center">
            <span className="badge-secondary">
              {job.experienceLevel}
            </span>
          </div>
        </div>
      </div>

      {/* Job Description */}
      <p className="text-gray-600 text-sm mb-5 line-clamp-2 leading-relaxed">
        {job.description}
      </p>

      {/* Category and Tags */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-2">
          <span className="badge-primary">
            {job.category}
          </span>
        </div>

        <div className="flex items-center space-x-2">
          {job.tags.slice(0, 2).map((tag, index) => (
            <span
              key={index}
              className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-50 text-gray-600 border border-gray-200"
            >
              <Tag className="h-3 w-3 mr-1" />
              {tag}
            </span>
          ))}
          {job.tags.length > 2 && (
            <span className="text-xs text-gray-500 font-medium">
              +{job.tags.length - 2} more
            </span>
          )}
        </div>
      </div>

      {/* Hover Action */}
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center shadow-md">
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </div>
  );
}
