import { useState } from 'react';
import { Search, TrendingUp, BookOpen, ExternalLink, DollarSign } from 'lucide-react';

interface ExplorerProps {
  onNavigate: (page: string) => void;
}

export function Explorer({ onNavigate }: ExplorerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedJob, setSelectedJob] = useState<any>(null);

  const jobDatabase = [
    {
      title: 'Data Analyst',
      description: 'Analyze data to help businesses make informed decisions',
      skills: ['SQL', 'Python', 'Excel', 'Tableau', 'Statistics'],
      salary: { min: 60000, max: 95000 },
      demand: 'High',
      resources: [
        { platform: 'Coursera', title: 'Google Data Analytics Certificate', url: 'https://www.coursera.org' },
        { platform: 'Udemy', title: 'Complete Data Analyst Bootcamp', url: 'https://www.udemy.com' },
        { platform: 'YouTube', title: 'SQL for Data Analysis', url: 'https://www.youtube.com' },
      ],
    },
    {
      title: 'Full Stack Developer',
      description: 'Build complete web applications from front-end to back-end',
      skills: ['JavaScript', 'React', 'Node.js', 'Databases', 'Git'],
      salary: { min: 75000, max: 130000 },
      demand: 'Very High',
      resources: [
        { platform: 'freeCodeCamp', title: 'Full Stack Development', url: 'https://www.freecodecamp.org' },
        { platform: 'Udemy', title: 'The Complete Web Developer Bootcamp', url: 'https://www.udemy.com' },
        { platform: 'YouTube', title: 'Full Stack Development Tutorial', url: 'https://www.youtube.com' },
      ],
    },
    {
      title: 'UX/UI Designer',
      description: 'Design user-friendly and visually appealing digital experiences',
      skills: ['Figma', 'Adobe XD', 'User Research', 'Prototyping', 'Visual Design'],
      salary: { min: 65000, max: 110000 },
      demand: 'High',
      resources: [
        { platform: 'Coursera', title: 'Google UX Design Certificate', url: 'https://www.coursera.org' },
        { platform: 'Udemy', title: 'UI/UX Design Specialization', url: 'https://www.udemy.com' },
        { platform: 'YouTube', title: 'Figma UI Design Tutorial', url: 'https://www.youtube.com' },
      ],
    },
    {
      title: 'Digital Marketing Specialist',
      description: 'Create and manage online marketing campaigns to grow businesses',
      skills: ['SEO', 'Google Ads', 'Social Media', 'Content Marketing', 'Analytics'],
      salary: { min: 50000, max: 85000 },
      demand: 'High',
      resources: [
        { platform: 'Google', title: 'Google Digital Marketing Certificate', url: 'https://grow.google' },
        { platform: 'HubSpot', title: 'Inbound Marketing Course', url: 'https://academy.hubspot.com' },
        { platform: 'YouTube', title: 'Digital Marketing Full Course', url: 'https://www.youtube.com' },
      ],
    },
    {
      title: 'Cloud Engineer',
      description: 'Design and manage cloud infrastructure and services',
      skills: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Linux'],
      salary: { min: 90000, max: 150000 },
      demand: 'Very High',
      resources: [
        { platform: 'AWS', title: 'AWS Certified Solutions Architect', url: 'https://aws.amazon.com/training' },
        { platform: 'Udemy', title: 'AWS Certified Cloud Practitioner', url: 'https://www.udemy.com' },
        { platform: 'YouTube', title: 'AWS Full Course', url: 'https://www.youtube.com' },
      ],
    },
    {
      title: 'Machine Learning Engineer',
      description: 'Build and deploy AI models to solve complex problems',
      skills: ['Python', 'TensorFlow', 'PyTorch', 'Machine Learning', 'Statistics'],
      salary: { min: 100000, max: 170000 },
      demand: 'Very High',
      resources: [
        { platform: 'Coursera', title: 'Machine Learning Specialization', url: 'https://www.coursera.org' },
        { platform: 'Udemy', title: 'Machine Learning A-Z', url: 'https://www.udemy.com' },
        { platform: 'YouTube', title: 'Machine Learning Course', url: 'https://www.youtube.com' },
      ],
    },
  ];

  const filteredJobs = searchQuery
    ? jobDatabase.filter(
        (job) =>
          job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          job.skills.some((skill) => skill.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : jobDatabase;

  const handleSearch = (job: any) => {
    setSelectedJob(job);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Skill & Career Explorer
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Search for any career and discover required skills, salary insights, and learning resources
          </p>
        </div>

        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for careers or skills (e.g., Data Analyst, Python, UX Designer)"
              className="w-full pl-14 pr-6 py-4 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-900 dark:text-white text-lg shadow-lg"
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-4 max-h-[600px] overflow-y-auto">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                {searchQuery ? 'Search Results' : 'Popular Careers'}
              </h3>
              <div className="space-y-2">
                {filteredJobs.map((job, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSearch(job)}
                    className={`w-full text-left p-4 rounded-lg transition-all ${
                      selectedJob?.title === job.title
                        ? 'bg-blue-50 dark:bg-blue-900/30 border-2 border-blue-600'
                        : 'bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 border-2 border-transparent'
                    }`}
                  >
                    <div className="font-semibold text-gray-900 dark:text-white mb-1">
                      {job.title}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      {job.skills.slice(0, 3).join(', ')}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            {selectedJob ? (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-6 text-white">
                  <h2 className="text-3xl font-bold mb-2">{selectedJob.title}</h2>
                  <p className="text-blue-100">{selectedJob.description}</p>
                </div>

                <div className="p-6">
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div className="flex items-center space-x-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
                      <div className="p-3 bg-green-100 dark:bg-green-900/40 rounded-lg">
                        <DollarSign className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Salary Range</div>
                        <div className="text-xl font-bold text-gray-900 dark:text-white">
                          ${(selectedJob.salary.min / 1000).toFixed(0)}k - $
                          {(selectedJob.salary.max / 1000).toFixed(0)}k
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                      <div className="p-3 bg-blue-100 dark:bg-blue-900/40 rounded-lg">
                        <TrendingUp className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Market Demand</div>
                        <div className="text-xl font-bold text-gray-900 dark:text-white">
                          {selectedJob.demand}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                      Required Skills
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {selectedJob.skills.map((skill: string, idx: number) => (
                        <span
                          key={idx}
                          className="px-4 py-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center space-x-2">
                      <BookOpen className="w-6 h-6 text-blue-600" />
                      <span>Where to Learn</span>
                    </h3>
                    <div className="space-y-3">
                      {selectedJob.resources.map((resource: any, idx: number) => (
                        <a
                          key={idx}
                          href={resource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all group"
                        >
                          <div>
                            <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                              {resource.platform}
                            </div>
                            <div className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                              {resource.title}
                            </div>
                          </div>
                          <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                        </a>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => onNavigate('recommendations')}
                    className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-cyan-700 transition-all"
                  >
                    View Similar Careers
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-12 text-center">
                <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Start Exploring Careers
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Select a career from the list or search for a specific role to view detailed
                  information, required skills, and learning resources
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
