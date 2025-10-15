import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string;
          role: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name: string;
          role?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string;
          role?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      questionnaire_responses: {
        Row: {
          id: string;
          user_id: string;
          area_of_interest: string[];
          education_background: string;
          known_skills: string[];
          cross_domain_skills: string[];
          hobbies: string[];
          personality_traits: string[];
          career_goals: string[];
          completed_at: string;
          created_at: string;
        };
      };
      careers: {
        Row: {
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
          created_at: string;
        };
      };
      learning_resources: {
        Row: {
          id: string;
          career_id: string;
          skill_name: string;
          platform: string;
          title: string;
          url: string;
          resource_type: string;
          created_at: string;
        };
      };
      user_recommendations: {
        Row: {
          id: string;
          user_id: string;
          career_id: string;
          match_percentage: number;
          reasoning: string;
          is_saved: boolean;
          created_at: string;
        };
      };
      user_progress: {
        Row: {
          id: string;
          user_id: string;
          skill_name: string;
          progress_percentage: number;
          status: string;
          resource_id: string | null;
          updated_at: string;
          created_at: string;
        };
      };
      chat_history: {
        Row: {
          id: string;
          user_id: string;
          message: string;
          sender: string;
          context: any;
          created_at: string;
        };
      };
      saved_jobs: {
        Row: {
          id: string;
          user_id: string;
          career_id: string;
          notes: string;
          created_at: string;
        };
      };
    };
  };
};
