import { ArrowRight, Target, Brain, TrendingUp, Users, Star, Sparkles } from 'lucide-react';

interface LandingProps {
  onNavigate: (page: string) => void;
}

export function Landing({ onNavigate }: LandingProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block mb-4">
            <div className="flex items-center space-x-2 bg-blue-100 dark:bg-blue-900/30 px-4 py-2 rounded-full">
              <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                AI-Powered Career Guidance
              </span>
            </div>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
            Find Your Perfect
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
              Career Path with AI
            </span>
          </h1>

          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Discover personalized career recommendations tailored to your unique skills,
            interests, and goals. Let AI guide you to your dream career.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => onNavigate('register')}
              className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl text-lg font-semibold hover:from-blue-700 hover:to-cyan-700 transition-all shadow-lg hover:shadow-xl flex items-center space-x-2"
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate('login')}
              className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl text-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-md border border-gray-200 dark:border-gray-700"
            >
              Sign In
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <div className="group bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all border border-gray-100 dark:border-gray-700 hover:-translate-y-1">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Brain className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              AI-Powered Matching
            </h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Our advanced AI analyzes your profile, skills, and interests to recommend
              the most suitable career paths personalized just for you.
            </p>
          </div>

          <div className="group bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all border border-gray-100 dark:border-gray-700 hover:-translate-y-1">
            <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Target className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              Personalized Learning
            </h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Get curated learning resources, courses, and certifications tailored to
              your career goals and current skill level.
            </p>
          </div>

          <div className="group bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all border border-gray-100 dark:border-gray-700 hover:-translate-y-1">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <TrendingUp className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              Real-Time Insights
            </h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Access up-to-date salary information, job market trends, and demand
              forecasts to make informed career decisions.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl p-12 text-white mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">
              Join Thousands of Students Finding Their Dream Careers
            </h2>
            <div className="flex flex-col sm:flex-row gap-8 justify-center items-center mb-8">
              <div className="flex items-center space-x-3">
                <Users className="w-8 h-8" />
                <div className="text-left">
                  <div className="text-3xl font-bold">10,000+</div>
                  <div className="text-blue-100">Active Users</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Star className="w-8 h-8" />
                <div className="text-left">
                  <div className="text-3xl font-bold">4.9/5</div>
                  <div className="text-blue-100">User Rating</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Target className="w-8 h-8" />
                <div className="text-left">
                  <div className="text-3xl font-bold">500+</div>
                  <div className="text-blue-100">Career Paths</div>
                </div>
              </div>
            </div>
            <button
              onClick={() => onNavigate('register')}
              className="px-8 py-4 bg-white text-blue-600 rounded-xl text-lg font-semibold hover:bg-blue-50 transition-all shadow-lg"
            >
              Start Your Journey Today
            </button>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
            What Our Users Say
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700">
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                "CareerAI helped me discover my passion for UX design. The AI recommendations
                were spot-on, and the learning resources got me started immediately!"
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold">
                  SK
                </div>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white">Sarah Kumar</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">UX Designer</div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700">
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                "As someone switching from mechanical to software engineering, this platform
                gave me the exact roadmap I needed. Game changer!"
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold">
                  RP
                </div>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white">Rajesh Patel</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Software Engineer</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="border-t border-gray-200 dark:border-gray-800 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-2 rounded-lg">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold text-gray-900 dark:text-white">CareerAI</span>
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Your AI-powered career guidance platform for the future.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer transition-colors">Features</li>
                <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer transition-colors">Pricing</li>
                <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer transition-colors">FAQ</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer transition-colors">About</li>
                <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer transition-colors">Careers</li>
                <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer transition-colors">Contact</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer transition-colors">Privacy</li>
                <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer transition-colors">Terms</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 dark:border-gray-800 mt-8 pt-8 text-center text-sm text-gray-600 dark:text-gray-400">
            © 2025 CareerAI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
