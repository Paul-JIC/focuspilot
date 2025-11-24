/**
 * FocusPilot TypeScript Type Definitions
 * Core data models for ADHD executive function management
 */

// Default categories - users can add custom ones
export const DEFAULT_CATEGORIES = ['family', 'business', 'factory', 'joineryos', 'health'] as const;
export type TaskCategory = string; // Now supports custom categories
export type Priority = 'high' | 'medium' | 'low';
export type EnergyLevel = 'high' | 'low';
export type TaskStatus = 'pending' | 'done';

export interface Task {
  id: string;
  text: string;
  category: TaskCategory;
  priority: Priority;
  energyRequired: EnergyLevel;
  status: TaskStatus;
  createdAt: Date;
  completedAt?: Date;
  deadline?: Date;
  notes?: string;
  estimatedMinutes?: number;
  matrixQuadrant?: string;
  substeps?: any[];
}

export interface Idea {
  id: string;
  text: string;
  category?: TaskCategory;
  createdAt: Date;
  reviewDate: Date;
  reviewed: boolean;
  convertedToTask?: boolean;
  taskId?: string;
}

export interface ActiveModule {
  id: string;
  name: string;
  category: 'joineryos';
  startedAt: Date;
  notes: string;
  status: 'active' | 'parked' | 'completed';
  parkedAt?: Date;
  completedAt?: Date;
}

export interface UserContext {
  priorities: string[];
  customCategories: string[]; // User-defined categories beyond defaults
  workHours: {
    start: string; // HH:mm format
    end: string;
  };
  familyTime: {
    start: string;
    end: string;
  };
  currentEnergyLevel?: EnergyLevel;
  overwhelmMode: boolean;
}

export interface WeeklyPlan {
  id: string;
  weekStarting: Date;
  generatedAt: Date;
  focusAreas: string[];
  dailyGoals: {
    [day: string]: string[];
  };
  gptSuggestions: string;
}

// GPT Response types
export interface NavigatorResponse {
  nextAction: string;
  taskId?: string;
  duration: string;
  afterThat: 'stop' | 'ask' | string;
  reasoning: string;
}

export interface DopamineFilterResponse {
  verdict: 'DOPAMINE' | 'PRIORITY';
  explanation: string;
  suggestion?: string;
}

export interface WeeklyPlanResponse {
  plan: WeeklyPlan;
  message: string;
}

// Store state types
export interface TaskStore {
  tasks: Task[];
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  completeTask: (id: string) => void;
  getTodaysTasks: () => Task[];
  getTasksByCategory: (category: TaskCategory) => Task[];
}

export interface IdeaStore {
  ideas: Idea[];
  addIdea: (text: string, category?: TaskCategory) => void;
  deleteIdea: (id: string) => void;
  markReviewed: (id: string) => void;
  convertToTask: (id: string, task: Omit<Task, 'id' | 'createdAt'>) => void;
  getUnreviewedIdeas: () => Idea[];
}

export interface ModuleStore {
  activeModule: ActiveModule | null;
  modules: ActiveModule[];
  startModule: (name: string, notes: string) => Promise<boolean>; // Returns false if module already active
  parkModule: (id: string) => void;
  completeModule: (id: string) => void;
  canStartNewModule: () => boolean;
}

export interface AppStore extends TaskStore, IdeaStore, ModuleStore {
  userContext: UserContext;
  updateUserContext: (updates: Partial<UserContext>) => void;
  weeklyPlan: WeeklyPlan | null;
  setWeeklyPlan: (plan: WeeklyPlan) => void;
  hydrated: boolean;
  setHydrated: (state: boolean) => void;
}
