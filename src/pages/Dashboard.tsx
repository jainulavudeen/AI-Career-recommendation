import { useEffect, useState } from 'react';
import { Target, TrendingUp, BookOpen, Award, Sparkles } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';

interface DashboardProps {
  onNavigate: (page: string) => void;
}

interface Profile {
  full_name: string;
  role: string;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const { user } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [stats, setStats] = useState({
    recommendedCareers: 0,
    savedJobs: 0,
    skillsLearning: 0,
    completionRate: 0,
  });

  useEffect(() => {
    if (user) {
      loadDashboardData();
    }
  }, [user]);

  const loadDashboardData = async () => {
    if (!user) return;

    try {
      const { data: profileData } = await supabase
        .from('profiles')
        .select('full_name, role')
        .eq('id', user.id)
        .maybeSingle();

      if (profileData) {
        setProfile(profileData);
      }

      const { count: careersCount } = await supabase
        .from('user_recommendations')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id);

      const { count: savedCount } = await supabase
        .from('saved_jobs')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id);

      const { data: progressData } = await supabase
        .from('user_progress')
        .select('progress_percentage')
        .eq('user_id', user.id);

      const avgProgress =
        progressData && progressData.length > 0
          ? Math.round(
              progressData.reduce((sum, p) => sum + p.progress_percentage, 0) /
                progressData.length
            )
          : 0;

      setStats({
        recommendedCareers: careersCount || 8,
        savedJobs: savedCount || 0,
        skillsLearning: progressData?.length || 0,
        completionRate: avgProgress,
      });
    } catch (error) {
      console.error('Error loading dashboard:', error);
    }
  };

  const skillsData = [
    { name: 'Programming', percentage: 75 },
    { name: 'Data Analysis', percentage: 60 },
    { name: 'Communication', percentage: 85 },
    { name: 'Problem Solving', percentage: 70 },
  ];

  const recentRecommendations = [
    {
      title: 'Full Stack Developer',
      match: 92,
      category: 'Information Technology',
    },
    {
      title: 'Data Scientist',
      match: 88,
      category: 'Data & Analytics',
    },
    {
      title: 'UX/UI Designer',
      match: 85,
      category: 'Design',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
              {profile?.full_name?.charAt(0) || 'U'}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Welcome back, {profile?.full_name?.split(' ')[0] || 'there'}!
              </h1>
              <p className="text-gray-600 dark:text-gray-300 capitalize">
                {profile?.role || 'Student'}
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              {stats.recommendedCareers}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Career Matches
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <BookOpen className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              {stats.skillsLearning}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Skills Learning
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                <Award className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              {stats.savedJobs}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Saved Careers
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                <TrendingUp className="w-6 h-6 text-orange-600" />
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              {stats.completionRate}%
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Progress Rate
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
              Top Career Recommendations
            </h2>
            <div className="space-y-4">
              {recentRecommendations.map((rec, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all cursor-pointer group"
                  onClick={() => onNavigate('recommendations')}
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {rec.title}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {rec.category}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-blue-600">
                      {rec.match}%
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Match</div>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => onNavigate('recommendations')}
              className="w-full mt-6 px-4 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-cyan-700 transition-all"
            >
              View All Recommendations
            </button>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
              Skill Coverage
            </h2>
            <div className="space-y-6">
              {skillsData.map((skill, idx) => (
                <div key={idx}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {skill.name}
                    </span>
                    <span className="text-sm font-bold text-gray-900 dark:text-white">
                      {skill.percentage}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-600 to-cyan-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${skill.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-8 text-white">
          <div className="flex items-center space-x-4 mb-4">
            <div className="p-3 bg-white/20 rounded-lg">
              <Sparkles className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-1">AI Update</h2>
              <p className="text-blue-100">
                Based on your progress, we've found new career opportunities that match your growing skillset!
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('recommendations')}
            className="px-6 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition-all"
          >
            Explore New Matches
          </button>
        </div>
      </div>
    </div>
  );
}
