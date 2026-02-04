import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Demo user data
const demoUser = {
  id: 'demo-user-123',
  email: 'demo@example.com',
  created_at: new Date().toISOString(),
};

// Create a mock client for demo mode when credentials are missing
const createDemoClient = () => {
  console.warn('Supabase credentials not found. Running in demo mode with mock data.');
  
  let currentUser = null;
  const listeners: ((event: string, session: any) => void)[] = [];

  return {
    auth: {
      getSession: async () => ({ 
        data: { session: currentUser ? { user: currentUser, access_token: 'demo-token' } : null } 
      }),
      signInWithPassword: async ({ email }: { email?: string }) => {
        // Auto-login with demo user
        currentUser = { ...demoUser, email: email || 'demo@example.com' };
        listeners.forEach(cb => cb('SIGNED_IN', { user: currentUser }));
        return { 
          data: { user: currentUser, session: { user: currentUser, access_token: 'demo-token' } }, 
          error: null 
        };
      },
      signUp: async ({ email }: { email?: string }) => {
        // Auto-create demo user
        currentUser = { ...demoUser, email: email || 'demo@example.com' };
        listeners.forEach(cb => cb('SIGNED_IN', { user: currentUser }));
        return { 
          data: { user: currentUser, session: { user: currentUser, access_token: 'demo-token' } }, 
          error: null 
        };
      },
      signOut: async () => {
        currentUser = null;
        listeners.forEach(cb => cb('SIGNED_OUT', null));
      },
      onAuthStateChange: (callback: (event: string, session: any) => void) => {
        listeners.push(callback);
        return { data: { subscription: { unsubscribe: () => {
          listeners.splice(listeners.indexOf(callback), 1);
        }}}};
      },
    },
    from: () => ({
      select: () => ({
        eq: () => ({
          single: async () => ({ data: null, error: null }),
          order: async () => ({ data: [], error: null }),
        }),
        order: async () => ({ data: [], error: null }),
        insert: async ({}) => ({ data: null, error: null }),
        update: () => ({
          eq: async () => ({ data: null, error: null }),
        }),
        delete: () => ({
          eq: async () => ({ data: null, error: null }),
        }),
      }),
    }),
  };
};

export const supabase = (supabaseUrl && supabaseAnonKey)
  ? createClient(supabaseUrl, supabaseAnonKey)
  : createDemoClient() as any;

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
