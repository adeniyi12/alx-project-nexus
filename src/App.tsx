import { useState } from 'react';
import { JobProvider } from './contexts/JobContext';
import { Layout } from './components/Layout';
import { SearchBar } from './components/SearchBar';
import { FilterPanel } from './components/FilterPanel';
import { JobList } from './components/JobList';
import { JobDetailModal } from './components/JobDetailModal';
import type { Job } from './types';

function App() {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleJobSelect = (job: Job) => {
    setSelectedJob(job);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedJob(null);
  };

  return (
    <JobProvider>
      <Layout>
        <div className="space-y-12">
          {/* Hero Section */}
          <div className="text-center gradient-bg -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-16 rounded-2xl">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
              Find Your Dream Job
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Discover thousands of job opportunities from top companies.
              Start your career journey today with our comprehensive job board.
            </p>

            {/* Search Bar */}
            <SearchBar />
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <FilterPanel />
            </div>

            {/* Job Listings */}
            <div className="lg:col-span-3">
              <JobList onJobSelect={handleJobSelect} />
            </div>
          </div>
        </div>

        {/* Job Detail Modal */}
        {selectedJob && (
          <JobDetailModal
            job={selectedJob}
            isOpen={isModalOpen}
            onClose={handleCloseModal}
          />
        )}
      </Layout>
    </JobProvider>
  );
}

export default App;
