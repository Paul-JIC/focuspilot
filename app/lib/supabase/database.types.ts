/**
 * Database TypeScript Types
 * Generated from Supabase schema
 */

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
  public: {
    Tables: {
      tasks: {
        Row: {
          id: string;
          user_id: string;
          text: string;
          category: string;
          priority: 'high' | 'medium' | 'low';
          energy_required: 'high' | 'low';
          status: 'pending' | 'done';
          notes: string | null;
          created_at: string;
          completed_at: string | null;
          deadline: string | null;
          estimated_minutes: number | null;
          matrix_quadrant: string | null;
          substeps: Json;
        };
        Insert: {
          id?: string;
          user_id: string;
          text: string;
          category: string;
          priority: 'high' | 'medium' | 'low';
          energy_required: 'high' | 'low';
          status?: 'pending' | 'done';
          notes?: string | null;
          created_at?: string;
          completed_at?: string | null;
          deadline?: string | null;
          estimated_minutes?: number | null;
          matrix_quadrant?: string | null;
          substeps?: Json;
        };
        Update: {
          id?: string;
          user_id?: string;
          text?: string;
          category?: string;
          priority?: 'high' | 'medium' | 'low';
          energy_required?: 'high' | 'low';
          status?: 'pending' | 'done';
          notes?: string | null;
          created_at?: string;
          completed_at?: string | null;
          deadline?: string | null;
          estimated_minutes?: number | null;
          matrix_quadrant?: string | null;
          substeps?: Json;
        };
      };
      ideas: {
        Row: {
          id: string;
          user_id: string;
          text: string;
          category: string | null;
          created_at: string;
          review_date: string;
          reviewed: boolean;
          converted_to_task: boolean;
          task_id: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          text: string;
          category?: string | null;
          created_at?: string;
          review_date?: string;
          reviewed?: boolean;
          converted_to_task?: boolean;
          task_id?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          text?: string;
          category?: string | null;
          created_at?: string;
          review_date?: string;
          reviewed?: boolean;
          converted_to_task?: boolean;
          task_id?: string | null;
        };
      };
      active_modules: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          category: string;
          started_at: string;
          notes: string | null;
          status: 'active' | 'parked' | 'completed';
          parked_at: string | null;
          completed_at: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          name: string;
          category?: string;
          started_at?: string;
          notes?: string | null;
          status?: 'active' | 'parked' | 'completed';
          parked_at?: string | null;
          completed_at?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          name?: string;
          category?: string;
          started_at?: string;
          notes?: string | null;
          status?: 'active' | 'parked' | 'completed';
          parked_at?: string | null;
          completed_at?: string | null;
        };
      };
      user_contexts: {
        Row: {
          user_id: string;
          priorities: string[];
          custom_categories: string[];
          work_hours_start: string;
          work_hours_end: string;
          family_time_start: string;
          family_time_end: string;
          current_energy_level: 'high' | 'low' | null;
          overwhelm_mode: boolean;
          notification_settings: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          priorities?: string[];
          custom_categories?: string[];
          work_hours_start?: string;
          work_hours_end?: string;
          family_time_start?: string;
          family_time_end?: string;
          current_energy_level?: 'high' | 'low' | null;
          overwhelm_mode?: boolean;
          notification_settings?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          user_id?: string;
          priorities?: string[];
          custom_categories?: string[];
          work_hours_start?: string;
          work_hours_end?: string;
          family_time_start?: string;
          family_time_end?: string;
          current_energy_level?: 'high' | 'low' | null;
          overwhelm_mode?: boolean;
          notification_settings?: Json;
          created_at?: string;
          updated_at?: string;
        };
      };
      progress_tracking: {
        Row: {
          id: string;
          user_id: string;
          date: string;
          tasks_completed: number;
          streak_count: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          date: string;
          tasks_completed?: number;
          streak_count?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          date?: string;
          tasks_completed?: number;
          streak_count?: number;
          created_at?: string;
        };
      };
      gpt_conversations: {
        Row: {
          id: string;
          user_id: string;
          type: string;
          prompt: string;
          response: Json;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          type: string;
          prompt: string;
          response: Json;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          type?: string;
          prompt?: string;
          response?: Json;
          created_at?: string;
        };
      };
    };
    Views: {
      todays_tasks: {
        Row: {
          id: string;
          user_id: string;
          text: string;
          category: string;
          priority: 'high' | 'medium' | 'low';
          energy_required: 'high' | 'low';
          status: 'pending' | 'done';
          notes: string | null;
          created_at: string;
          completed_at: string | null;
          deadline: string | null;
          estimated_minutes: number | null;
          matrix_quadrant: string | null;
          substeps: Json;
          is_today: boolean;
        };
      };
      user_active_module: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          category: string;
          started_at: string;
          notes: string | null;
          status: 'active' | 'parked' | 'completed';
          parked_at: string | null;
          completed_at: string | null;
        };
      };
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
}
