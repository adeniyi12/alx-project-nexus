import { Filter, X } from 'lucide-react';
import { useJobs } from '../contexts/JobContext';
import type { JobCategory, ExperienceLevel } from '../types';

const categories: JobCategory[] = [
  'Software Engineering',
  'Data Science',
  'Product Management',
  'Design',
  'Marketing',
  'Sales',
  'Customer Success',
  'Operations',
  'Finance',
  'Human Resources'
];

const experienceLevels: ExperienceLevel[] = [
  'Entry-Level',
  'Mid-Level',
  'Senior'
];

export function FilterPanel() {
  const { state, updateFilters, resetFilters } = useJobs();
  const { filters } = state;

  const hasActiveFilters = filters.category || filters.location || filters.experienceLevel || filters.isRemote !== undefined;

  return (
    <div className="card sticky top-24 animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-8 h-8 bg-primary-50 rounded-lg">
            <Filter className="h-4 w-4 text-primary-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
        </div>
        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="flex items-center space-x-1 text-sm text-primary-600 hover:text-primary-700 font-medium px-2 py-1 rounded-lg hover:bg-primary-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
          >
            <X className="h-4 w-4" />
            <span>Clear all</span>
          </button>
        )}
      </div>

      <div className="space-y-8">
        {/* Category Filter */}
        <div>
          <label className="label">
            <span className="flex items-center space-x-2">
              <span>Category</span>
              {filters.category && (
                <span className="badge-primary text-xs">
                  {filters.category}
                </span>
              )}
            </span>
          </label>
          <select
            value={filters.category}
            onChange={(e) => updateFilters({ category: e.target.value as JobCategory | '' })}
            className="input-field"
          >
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Location Filter */}
        <div>
          <label className="label">
            <span className="flex items-center space-x-2">
              <span>Location</span>
              {filters.location && (
                <span className="badge-secondary text-xs">
                  {filters.location}
                </span>
              )}
            </span>
          </label>
          <input
            type="text"
            value={filters.location}
            onChange={(e) => updateFilters({ location: e.target.value })}
            placeholder="Enter city or state"
            className="input-field"
          />
        </div>

        {/* Experience Level Filter */}
        <div>
          <label className="label">
            <span className="flex items-center space-x-2">
              <span>Experience Level</span>
              {filters.experienceLevel && (
                <span className="badge-secondary text-xs">
                  {filters.experienceLevel}
                </span>
              )}
            </span>
          </label>
          <select
            value={filters.experienceLevel}
            onChange={(e) => updateFilters({ experienceLevel: e.target.value as ExperienceLevel | '' })}
            className="input-field"
          >
            <option value="">All Levels</option>
            {experienceLevels.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>

        {/* Remote Work Filter */}
        <div>
          <label className="label">
            <span className="flex items-center space-x-2">
              <span>Work Type</span>
              {filters.isRemote !== undefined && (
                <span className="badge-success text-xs">
                  {filters.isRemote ? 'Remote' : 'On-site'}
                </span>
              )}
            </span>
          </label>
          <div className="space-y-3">
            <label className="flex items-center group cursor-pointer">
              <input
                type="radio"
                name="remote"
                checked={filters.isRemote === undefined}
                onChange={() => updateFilters({ isRemote: undefined })}
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 focus:ring-offset-0"
              />
              <span className="ml-3 text-sm text-gray-700 group-hover:text-gray-900 transition-colors duration-200">All</span>
            </label>
            <label className="flex items-center group cursor-pointer">
              <input
                type="radio"
                name="remote"
                checked={filters.isRemote === true}
                onChange={() => updateFilters({ isRemote: true })}
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 focus:ring-offset-0"
              />
              <span className="ml-3 text-sm text-gray-700 group-hover:text-gray-900 transition-colors duration-200 flex items-center">
                Remote Only
                <span className="ml-2 text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full">Popular</span>
              </span>
            </label>
            <label className="flex items-center group cursor-pointer">
              <input
                type="radio"
                name="remote"
                checked={filters.isRemote === false}
                onChange={() => updateFilters({ isRemote: false })}
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 focus:ring-offset-0"
              />
              <span className="ml-3 text-sm text-gray-700 group-hover:text-gray-900 transition-colors duration-200">On-site Only</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
