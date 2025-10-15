import { useState } from 'react';
import { ChevronRight, ChevronLeft, Sparkles, CheckCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';

interface QuestionnaireProps {
  onNavigate: (page: string) => void;
}

const INTERESTS = [
  'Information Technology',
  'Mechanical Engineering',
  'Arts & Design',
  'Business & Management',
  'Healthcare',
  'Education',
  'Finance',
  'Marketing',
  'Science & Research',
  'Media & Entertainment',
];

const SKILLS_OPTIONS = [
  'Programming',
  'Data Analysis',
  'Design',
  'Communication',
  'Leadership',
  'Problem Solving',
  'Creativity',
  'Project Management',
  'Technical Writing',
  'Public Speaking',
];

const GOALS = [
  'High Salary',
  'Work-Life Balance',
  'Career Growth',
  'Creativity & Innovation',
  'Making Impact',
  'Job Security',
  'Remote Work',
  'Leadership Roles',
];

export function Questionnaire({ onNavigate }: QuestionnaireProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    areaOfInterest: [] as string[],
    educationBackground: '',
    knownSkills: [] as string[],
    customSkills: '',
    crossDomainSkills: [] as string[],
    hobbies: '',
    personalityTraits: '',
    careerGoals: [] as string[],
  });

  const totalSteps = 5;
  const progress = (step / totalSteps) * 100;

  const toggleSelection = (field: keyof typeof formData, value: string) => {
    const current = formData[field] as string[];
    if (current.includes(value)) {
      setFormData({
        ...formData,
        [field]: current.filter((item) => item !== value),
      });
    } else {
      setFormData({
        ...formData,
        [field]: [...current, value],
      });
    }
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = async () => {
    if (!user) return;

    setLoading(true);
    try {
      const allSkills = [
        ...formData.knownSkills,
        ...formData.customSkills.split(',').map((s) => s.trim()).filter(Boolean),
      ];

      const { error } = await supabase.from('questionnaire_responses').insert({
        user_id: user.id,
        area_of_interest: formData.areaOfInterest,
        education_background: formData.educationBackground,
        known_skills: allSkills,
        cross_domain_skills: formData.crossDomainSkills,
        hobbies: formData.hobbies.split(',').map((s) => s.trim()).filter(Boolean),
        personality_traits: formData.personalityTraits.split(',').map((s) => s.trim()).filter(Boolean),
        career_goals: formData.careerGoals,
      });

      if (error) throw error;

      onNavigate('chatbot');
    } catch (error: any) {
      console.error('Error saving questionnaire:', error);
      alert('Failed to save questionnaire. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-2 mb-4">
            <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-2 rounded-lg">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Let's Get to Know You Better!
            </span>
          </div>
          <p className="text-gray-600 dark:text-gray-300">
            Answer a few questions to help us recommend the perfect career path
          </p>
        </div>

        <div className="mb-8">
          <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-300 mb-2">
            <span>Step {step} of {totalSteps}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blue-600 to-cyan-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-gray-700">
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                What are your areas of interest?
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Select all that apply
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {INTERESTS.map((interest) => (
                  <button
                    key={interest}
                    onClick={() => toggleSelection('areaOfInterest', interest)}
                    className={`p-4 rounded-xl border-2 transition-all text-left ${
                      formData.areaOfInterest.includes(interest)
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-gray-900 dark:text-white">
                        {interest}
                      </span>
                      {formData.areaOfInterest.includes(interest) && (
                        <CheckCircle className="w-5 h-5 text-blue-600" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Educational Background
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Tell us about your current or completed education
              </p>
              <textarea
                value={formData.educationBackground}
                onChange={(e) =>
                  setFormData({ ...formData, educationBackground: e.target.value })
                }
                className="w-full p-4 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-900 dark:text-white"
                rows={6}
                placeholder="E.g., Bachelor's in Computer Science, Currently pursuing MBA, High School Graduate interested in coding..."
              />
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Your Skills
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Select your existing skills
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                {SKILLS_OPTIONS.map((skill) => (
                  <button
                    key={skill}
                    onClick={() => toggleSelection('knownSkills', skill)}
                    className={`p-3 rounded-lg border-2 transition-all text-sm ${
                      formData.knownSkills.includes(skill)
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20 text-blue-600'
                        : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-blue-300'
                    }`}
                  >
                    {skill}
                  </button>
                ))}
              </div>
              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Add custom skills (comma-separated)
                </label>
                <input
                  type="text"
                  value={formData.customSkills}
                  onChange={(e) =>
                    setFormData({ ...formData, customSkills: e.target.value })
                  }
                  className="w-full p-4 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-900 dark:text-white"
                  placeholder="E.g., Python, Photoshop, Video Editing"
                />
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Hobbies & Personality
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                This helps us understand you better
              </p>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Hobbies (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={formData.hobbies}
                    onChange={(e) =>
                      setFormData({ ...formData, hobbies: e.target.value })
                    }
                    className="w-full p-4 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-900 dark:text-white"
                    placeholder="E.g., Reading, Gaming, Photography, Cooking"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Personality Traits (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={formData.personalityTraits}
                    onChange={(e) =>
                      setFormData({ ...formData, personalityTraits: e.target.value })
                    }
                    className="w-full p-4 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-900 dark:text-white"
                    placeholder="E.g., Creative, Analytical, Detail-oriented, Team player"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 5 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Career Goals
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                What matters most to you in your career?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {GOALS.map((goal) => (
                  <button
                    key={goal}
                    onClick={() => toggleSelection('careerGoals', goal)}
                    className={`p-4 rounded-xl border-2 transition-all text-left ${
                      formData.careerGoals.includes(goal)
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-gray-900 dark:text-white">
                        {goal}
                      </span>
                      {formData.careerGoals.includes(goal) && (
                        <CheckCircle className="w-5 h-5 text-blue-600" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-between mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={handleBack}
              disabled={step === 1}
              className="flex items-center space-x-2 px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Back</span>
            </button>

            {step < totalSteps ? (
              <button
                onClick={handleNext}
                className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-cyan-700 transition-all shadow-lg"
              >
                <span>Next</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-cyan-700 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>{loading ? 'Saving...' : 'Complete'}</span>
                <CheckCircle className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
