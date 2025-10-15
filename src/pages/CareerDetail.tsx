import { ArrowLeft, DollarSign, TrendingUp, Award, BookOpen, ExternalLink, CheckCircle } from 'lucide-react';

interface Career {
  id: string;
  name: string;
  description: string;
  category: string;
  required_skills: string[];
  salary_min: number;
  salary_max: number;
  demand_level: string;
  difficulty_level: string;
  job_roles: string[];
  certifications: string[];
  growth_roadmap: any;
}

interface CareerDetailProps {
  career: Career;
  onNavigate: (page: string) => void;
}

export function CareerDetail({ career, onNavigate }: CareerDetailProps) {
  const learningResources = [
    {
      platform: 'Coursera',
      title: `${career.name} Specialization`,
      url: 'https://www.coursera.org',
      type: 'Course',
    },
    {
      platform: 'Udemy',
      title: `Complete ${career.name} Bootcamp`,
      url: 'https://www.udemy.com',
      type: 'Course',
    },
    {
      platform: 'YouTube',
      title: `${career.name} Tutorial Playlist`,
      url: 'https://www.youtube.com',
      type: 'Video',
    },
  ];

  const roadmap = [
    {
      level: 'Entry Level',
      duration: '0-2 years',
      title: 'Junior ' + career.name.split(' ')[0],
      skills: career.required_skills.slice(0, 3),
      salary: `$${(career.salary_min / 1000).toFixed(0)}k - $${((career.salary_min + career.salary_max) / 2000).toFixed(0)}k`,
    },
    {
      level: 'Mid Level',
      duration: '2-5 years',
      title: career.name,
      skills: career.required_skills.slice(0, 5),
      salary: `$${((career.salary_min + career.salary_max) / 2000).toFixed(0)}k - $${((career.salary_max * 1.2) / 1000).toFixed(0)}k`,
    },
    {
      level: 'Senior Level',
      duration: '5+ years',
      title: 'Senior ' + career.name.split(' ')[0],
      skills: [...career.required_skills, 'Leadership', 'Mentoring'],
      salary: `$${((career.salary_max * 1.2) / 1000).toFixed(0)}k - $${((career.salary_max * 1.5) / 1000).toFixed(0)}k`,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20 pb-12 px-4">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={() => onNavigate('recommendations')}
          className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Recommendations</span>
        </button>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-8 text-white">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-4xl font-bold mb-2">{career.name}</h1>
                <p className="text-blue-100 text-lg">{career.category}</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2 text-center">
                <div className="text-xs text-blue-100 mb-1">Difficulty</div>
                <div className="text-lg font-bold capitalize">{career.difficulty_level}</div>
              </div>
            </div>
          </div>

          <div className="p-8">
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="flex items-center space-x-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
                <div className="p-3 bg-green-100 dark:bg-green-900/40 rounded-lg">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Salary Range</div>
                  <div className="text-lg font-bold text-gray-900 dark:text-white">
                    ${(career.salary_min / 1000).toFixed(0)}k - ${(career.salary_max / 1000).toFixed(0)}k
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                <div className="p-3 bg-blue-100 dark:bg-blue-900/40 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Market Demand</div>
                  <div className="text-lg font-bold text-gray-900 dark:text-white capitalize">
                    {career.demand_level}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
                <div className="p-3 bg-purple-100 dark:bg-purple-900/40 rounded-lg">
                  <Award className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Job Openings</div>
                  <div className="text-lg font-bold text-gray-900 dark:text-white">
                    {Math.floor(Math.random() * 5000) + 1000}+
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Career Overview
              </h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {career.description}
              </p>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Required Skills
              </h2>
              <div className="flex flex-wrap gap-3">
                {career.required_skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {career.certifications.length > 0 && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Recommended Certifications
                </h2>
                <div className="space-y-2">
                  {career.certifications.map((cert, idx) => (
                    <div
                      key={idx}
                      className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
                    >
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span className="text-gray-900 dark:text-white">{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Learning Resources
              </h2>
              <div className="grid md:grid-cols-3 gap-4">
                {learningResources.map((resource, idx) => (
                  <a
                    key={idx}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all border border-gray-200 dark:border-gray-600"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                      <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-blue-600" />
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      {resource.platform}
                    </div>
                    <div className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {resource.title}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                      {resource.type}
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Career Growth Roadmap
              </h2>
              <div className="space-y-6">
                {roadmap.map((stage, idx) => (
                  <div key={idx} className="relative pl-8">
                    <div className="absolute left-0 top-0 w-4 h-4 bg-blue-600 rounded-full" />
                    {idx < roadmap.length - 1 && (
                      <div className="absolute left-[7px] top-4 bottom-0 w-0.5 bg-blue-200 dark:bg-blue-800" />
                    )}
                    <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1">
                            {stage.level}
                          </div>
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                            {stage.title}
                          </h3>
                        </div>
                        <div className="text-right">
                          <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                            Experience
                          </div>
                          <div className="text-sm font-semibold text-gray-900 dark:text-white">
                            {stage.duration}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3 mb-3">
                        <DollarSign className="w-4 h-4 text-green-600" />
                        <span className="text-gray-700 dark:text-gray-300">{stage.salary}</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {stage.skills.map((skill, skillIdx) => (
                          <span
                            key={skillIdx}
                            className="px-2 py-1 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded text-xs border border-gray-200 dark:border-gray-600"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {career.job_roles.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Related Job Roles
                </h2>
                <div className="grid md:grid-cols-2 gap-3">
                  {career.job_roles.map((role, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg text-gray-900 dark:text-white"
                    >
                      {role}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
