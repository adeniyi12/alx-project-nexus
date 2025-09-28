import type { Job, JobFilters, ApiResponse, PaginatedResponse } from '../types';

// Mock job data
const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Frontend Developer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    category: 'Software Engineering',
    experienceLevel: 'Senior',
    salary: { min: 120000, max: 160000, currency: 'USD' },
    description: 'We are looking for a Senior Frontend Developer to join our dynamic team. You will be responsible for building user-facing features using React and modern web technologies.',
    requirements: [
      '5+ years of experience with React',
      'Strong knowledge of TypeScript',
      'Experience with state management (Redux, Context API)',
      'Familiarity with testing frameworks (Jest, React Testing Library)',
      'Understanding of web performance optimization'
    ],
    benefits: [
      'Competitive salary and equity',
      'Health, dental, and vision insurance',
      'Flexible work arrangements',
      '401(k) matching',
      'Professional development budget'
    ],
    postedDate: '2024-01-15',
    applicationDeadline: '2024-02-15',
    isRemote: true,
    tags: ['React', 'TypeScript', 'JavaScript', 'CSS', 'HTML']
  },
  {
    id: '2',
    title: 'Data Scientist',
    company: 'DataFlow Analytics',
    location: 'New York, NY',
    category: 'Data Science',
    experienceLevel: 'Mid-Level',
    salary: { min: 90000, max: 130000, currency: 'USD' },
    description: 'Join our data science team to build predictive models and extract insights from large datasets. You will work with cross-functional teams to drive data-driven decisions.',
    requirements: [
      '3+ years of experience in data science',
      'Proficiency in Python and R',
      'Experience with machine learning frameworks (scikit-learn, TensorFlow)',
      'Strong statistical analysis skills',
      'Experience with SQL and data visualization tools'
    ],
    benefits: [
      'Competitive compensation',
      'Health and wellness benefits',
      'Remote work options',
      'Learning and development opportunities',
      'Stock options'
    ],
    postedDate: '2024-01-12',
    applicationDeadline: '2024-02-12',
    isRemote: false,
    tags: ['Python', 'Machine Learning', 'SQL', 'Statistics', 'Data Visualization']
  },
  {
    id: '3',
    title: 'Junior Product Manager',
    company: 'StartupXYZ',
    location: 'Austin, TX',
    category: 'Product Management',
    experienceLevel: 'Entry-Level',
    salary: { min: 70000, max: 90000, currency: 'USD' },
    description: 'We are seeking a Junior Product Manager to help drive product strategy and execution. This is a great opportunity for someone looking to start their career in product management.',
    requirements: [
      '1-2 years of experience in product or related field',
      'Strong analytical and problem-solving skills',
      'Excellent communication and collaboration abilities',
      'Experience with product management tools (Jira, Confluence)',
      'Understanding of agile development methodologies'
    ],
    benefits: [
      'Competitive salary',
      'Health insurance',
      'Flexible PTO',
      'Professional growth opportunities',
      'Startup equity'
    ],
    postedDate: '2024-01-10',
    applicationDeadline: '2024-02-10',
    isRemote: true,
    tags: ['Product Strategy', 'Agile', 'Analytics', 'Communication', 'Jira']
  },
  {
    id: '4',
    title: 'UX/UI Designer',
    company: 'DesignStudio Pro',
    location: 'Los Angeles, CA',
    category: 'Design',
    experienceLevel: 'Mid-Level',
    salary: { min: 80000, max: 110000, currency: 'USD' },
    description: 'We are looking for a talented UX/UI Designer to create intuitive and visually appealing user experiences. You will work closely with product and engineering teams.',
    requirements: [
      '3+ years of UX/UI design experience',
      'Proficiency in design tools (Figma, Sketch, Adobe Creative Suite)',
      'Strong portfolio demonstrating design process',
      'Understanding of user-centered design principles',
      'Experience with prototyping and user testing'
    ],
    benefits: [
      'Competitive salary',
      'Health and dental insurance',
      'Creative work environment',
      'Professional development budget',
      'Flexible work schedule'
    ],
    postedDate: '2024-01-08',
    applicationDeadline: '2024-02-08',
    isRemote: false,
    tags: ['Figma', 'User Experience', 'Prototyping', 'Visual Design', 'User Research']
  },
  {
    id: '5',
    title: 'DevOps Engineer',
    company: 'CloudTech Solutions',
    location: 'Seattle, WA',
    category: 'Software Engineering',
    experienceLevel: 'Senior',
    salary: { min: 130000, max: 170000, currency: 'USD' },
    description: 'Join our DevOps team to build and maintain scalable infrastructure. You will work with containerization, CI/CD pipelines, and cloud platforms.',
    requirements: [
      '5+ years of DevOps experience',
      'Strong knowledge of AWS/Azure/GCP',
      'Experience with Docker and Kubernetes',
      'Proficiency in Infrastructure as Code (Terraform, CloudFormation)',
      'Experience with CI/CD tools (Jenkins, GitLab CI, GitHub Actions)'
    ],
    benefits: [
      'Excellent compensation package',
      'Comprehensive health benefits',
      'Remote work flexibility',
      '401(k) with company match',
      'Annual learning stipend'
    ],
    postedDate: '2024-01-05',
    applicationDeadline: '2024-02-05',
    isRemote: true,
    tags: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD']
  }
];

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const jobService = {
  async getJobs(filters: JobFilters, page = 1, limit = 10): Promise<ApiResponse<PaginatedResponse<Job>>> {
    await delay(500); // Simulate network delay

    let filteredJobs = mockJobs;

    // Apply filters
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      filteredJobs = filteredJobs.filter(job =>
        job.title.toLowerCase().includes(searchTerm) ||
        job.company.toLowerCase().includes(searchTerm) ||
        job.description.toLowerCase().includes(searchTerm) ||
        job.tags.some(tag => tag.toLowerCase().includes(searchTerm))
      );
    }

    if (filters.category) {
      filteredJobs = filteredJobs.filter(job => job.category === filters.category);
    }

    if (filters.location) {
      filteredJobs = filteredJobs.filter(job =>
        job.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    if (filters.experienceLevel) {
      filteredJobs = filteredJobs.filter(job => job.experienceLevel === filters.experienceLevel);
    }

    if (filters.isRemote !== undefined) {
      filteredJobs = filteredJobs.filter(job => job.isRemote === filters.isRemote);
    }

    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedJobs = filteredJobs.slice(startIndex, endIndex);

    return {
      success: true,
      data: {
        data: paginatedJobs,
        total: filteredJobs.length,
        page,
        limit,
        totalPages: Math.ceil(filteredJobs.length / limit)
      }
    };
  },

  async getJobById(id: string): Promise<ApiResponse<Job | null>> {
    await delay(300);

    const job = mockJobs.find(job => job.id === id);
    
    return {
      success: true,
      data: job || null
    };
  },

  async submitApplication(_application: Omit<any, 'id' | 'submittedAt'>): Promise<ApiResponse<{ id: string }>> {
    await delay(1000);

    // Simulate successful application submission
    const applicationId = Math.random().toString(36).substr(2, 9);
    
    return {
      success: true,
      data: { id: applicationId },
      message: 'Application submitted successfully!'
    };
  }
};
