import { Briefcase, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-soft border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl shadow-md">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">Project Nexus</h1>
                <p className="text-xs text-gray-500 font-medium">Find your dream job</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1">
              <a href="#" className="px-3 py-2 text-gray-700 hover:text-primary-600 hover:bg-gray-50 font-medium rounded-lg transition-all duration-200">
                Jobs
              </a>
              <a href="#" className="px-3 py-2 text-gray-700 hover:text-primary-600 hover:bg-gray-50 font-medium rounded-lg transition-all duration-200">
                Companies
              </a>
              <a href="#" className="px-3 py-2 text-gray-700 hover:text-primary-600 hover:bg-gray-50 font-medium rounded-lg transition-all duration-200">
                About
              </a>
              <div className="ml-4 pl-4 border-l border-gray-200">
                <button className="btn-primary">
                  Post a Job
                </button>
              </div>
            </nav>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors duration-200"
              >
                {isMobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden border-t border-gray-100 py-4 animate-slide-up">
              <div className="flex flex-col space-y-2">
                <a href="#" className="px-3 py-2 text-gray-700 hover:text-primary-600 hover:bg-gray-50 font-medium rounded-lg transition-all duration-200">
                  Jobs
                </a>
                <a href="#" className="px-3 py-2 text-gray-700 hover:text-primary-600 hover:bg-gray-50 font-medium rounded-lg transition-all duration-200">
                  Companies
                </a>
                <a href="#" className="px-3 py-2 text-gray-700 hover:text-primary-600 hover:bg-gray-50 font-medium rounded-lg transition-all duration-200">
                  About
                </a>
                <div className="pt-2 mt-2 border-t border-gray-100">
                  <button className="btn-primary w-full">
                    Post a Job
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-screen">
        <div className="animate-fade-in">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl shadow-md">
                  <Briefcase className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-gray-900 tracking-tight">JobBoard</span>
              </div>
              <p className="text-gray-600 max-w-md leading-relaxed mb-6">
                Connecting talented professionals with amazing opportunities.
                Find your next career move with our comprehensive job board platform.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-primary-600 transition-colors duration-200">
                  <span className="sr-only">Twitter</span>
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M6.29 18.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0020 3.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.073 4.073 0 01.8 7.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 010 16.407a11.616 11.616 0 006.29 1.84" />
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-primary-600 transition-colors duration-200">
                  <span className="sr-only">LinkedIn</span>
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-6">
                For Job Seekers
              </h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-600 hover:text-primary-600 transition-colors duration-200 text-sm">Browse Jobs</a></li>
                <li><a href="#" className="text-gray-600 hover:text-primary-600 transition-colors duration-200 text-sm">Career Advice</a></li>
                <li><a href="#" className="text-gray-600 hover:text-primary-600 transition-colors duration-200 text-sm">Resume Builder</a></li>
                <li><a href="#" className="text-gray-600 hover:text-primary-600 transition-colors duration-200 text-sm">Salary Guide</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-6">
                For Employers
              </h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-600 hover:text-primary-600 transition-colors duration-200 text-sm">Post Jobs</a></li>
                <li><a href="#" className="text-gray-600 hover:text-primary-600 transition-colors duration-200 text-sm">Find Candidates</a></li>
                <li><a href="#" className="text-gray-600 hover:text-primary-600 transition-colors duration-200 text-sm">Pricing</a></li>
                <li><a href="#" className="text-gray-600 hover:text-primary-600 transition-colors duration-200 text-sm">Resources</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-100 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm">
              © 2024 JobBoard. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-500 hover:text-primary-600 transition-colors duration-200 text-sm">Privacy Policy</a>
              <a href="#" className="text-gray-500 hover:text-primary-600 transition-colors duration-200 text-sm">Terms of Service</a>
              <a href="#" className="text-gray-500 hover:text-primary-600 transition-colors duration-200 text-sm">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
