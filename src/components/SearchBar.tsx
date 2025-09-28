import { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { useJobs } from '../contexts/JobContext';

export function SearchBar() {
  const { state, updateFilters } = useJobs();
  const [searchTerm, setSearchTerm] = useState(state.filters.search);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      updateFilters({ search: searchTerm });
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm, updateFilters]);

  const handleClear = () => {
    setSearchTerm('');
  };

  return (
    <div className="relative max-w-2xl mx-auto">
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400 group-focus-within:text-primary-500 transition-colors duration-200" />
        </div>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="block w-full pl-12 pr-12 py-4 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent text-base shadow-soft hover:shadow-medium transition-all duration-200"
          placeholder="Search jobs, companies, or keywords..."
          aria-label="Search jobs"
        />
        <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
          {searchTerm ? (
            <button
              onClick={handleClear}
              className="p-1 text-gray-400 hover:text-gray-600 focus:outline-none focus:text-gray-600 rounded-full hover:bg-gray-100 transition-all duration-200"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          ) : (
            <div className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-md pointer-events-none">
              ⌘K
            </div>
          )}
        </div>
      </div>

      {/* Popular searches */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        <span className="text-sm text-gray-500 mr-2">Popular:</span>
        {['React Developer', 'Product Manager', 'Data Scientist', 'Remote'].map((term) => (
          <button
            key={term}
            onClick={() => setSearchTerm(term)}
            className="px-3 py-1 text-xs font-medium text-gray-600 bg-gray-100 hover:bg-primary-50 hover:text-primary-700 rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
          >
            {term}
          </button>
        ))}
      </div>
    </div>
  );
}
