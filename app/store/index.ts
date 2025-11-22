import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  AppStore,
  Task,
  Idea,
  ActiveModule,
  TaskCategory,
  UserContext,
  WeeklyPlan,
} from '../types';
import { generateId, isToday, STORAGE_KEYS } from '../lib/utils';

/**
 * Main FocusPilot store
 * Handles all app state with localStorage persistence
 */
export const useStore = create<AppStore>()(
  persist(
    (set, get) => ({
      // Tasks state
      tasks: [],
      ideas: [],
      modules: [],
      activeModule: null,
      weeklyPlan: null,
      hydrated: false,

      // User context with sensible defaults
      userContext: {
        priorities: [],
        customCategories: [], // User can add custom categories beyond defaults
        workHours: { start: '09:00', end: '17:00' },
        familyTime: { start: '18:00', end: '21:00' },
        overwhelmMode: false,
      },

      // Task management
      addTask: (taskData) => {
        const task: Task = {
          ...taskData,
          id: generateId(),
          createdAt: new Date(),
        };
        set((state) => ({
          tasks: [task, ...state.tasks],
        }));
      },

      updateTask: (id, updates) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, ...updates } : task
          ),
        }));
      },

      deleteTask: (id) => {
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        }));
      },

      completeTask: (id) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? { ...task, status: 'done' as const, completedAt: new Date() }
              : task
          ),
        }));
      },

      getTodaysTasks: () => {
        const tasks = get().tasks;
        return tasks
          .filter((task) => task.status === 'pending')
          .filter((task) => !task.deadline || isToday(task.deadline))
          .sort((a, b) => {
            // Sort by priority (high > medium > low)
            const priorityOrder = { high: 0, medium: 1, low: 2 };
            return priorityOrder[a.priority] - priorityOrder[b.priority];
          })
          .slice(0, 3); // ADHD-friendly: Maximum 3 tasks
      },

      getTasksByCategory: (category) => {
        return get().tasks.filter(
          (task) => task.category === category && task.status === 'pending'
        );
      },

      // Idea management
      addIdea: (text, category) => {
        const idea: Idea = {
          id: generateId(),
          text,
          category,
          createdAt: new Date(),
          reviewDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
          reviewed: false,
        };
        set((state) => ({
          ideas: [idea, ...state.ideas],
        }));
      },

      deleteIdea: (id) => {
        set((state) => ({
          ideas: state.ideas.filter((idea) => idea.id !== id),
        }));
      },

      markReviewed: (id) => {
        set((state) => ({
          ideas: state.ideas.map((idea) =>
            idea.id === id ? { ...idea, reviewed: true } : idea
          ),
        }));
      },

      convertToTask: (id, taskData) => {
        const { addTask, ideas } = get();
        const idea = ideas.find((i) => i.id === id);
        if (idea) {
          addTask(taskData);
          set((state) => ({
            ideas: state.ideas.map((i) =>
              i.id === id
                ? { ...i, convertedToTask: true, reviewed: true }
                : i
            ),
          }));
        }
      },

      getUnreviewedIdeas: () => {
        return get().ideas.filter((idea) => !idea.reviewed);
      },

      // Module management (One Active Module Rule)
      startModule: (name, notes) => {
        if (get().activeModule !== null) {
          return false; // Cannot start new module when one is active
        }

        const module: ActiveModule = {
          id: generateId(),
          name,
          category: 'joineryos',
          startedAt: new Date(),
          notes,
          status: 'active',
        };

        set((state) => ({
          activeModule: module,
          modules: [module, ...state.modules],
        }));

        return true;
      },

      parkModule: (id) => {
        set((state) => ({
          activeModule: null,
          modules: state.modules.map((mod) =>
            mod.id === id
              ? { ...mod, status: 'parked' as const, parkedAt: new Date() }
              : mod
          ),
        }));
      },

      completeModule: (id) => {
        set((state) => ({
          activeModule: null,
          modules: state.modules.map((mod) =>
            mod.id === id
              ? { ...mod, status: 'completed' as const, completedAt: new Date() }
              : mod
          ),
        }));
      },

      canStartNewModule: () => {
        return get().activeModule === null;
      },

      // User context management
      updateUserContext: (updates) => {
        set((state) => ({
          userContext: {
            ...state.userContext,
            ...updates,
          },
        }));
      },

      // Weekly plan
      setWeeklyPlan: (plan) => {
        set({ weeklyPlan: plan });
      },

      // Hydration state
      setHydrated: (state) => {
        set({ hydrated: state });
      },
    }),
    {
      name: 'focuspilot-storage',
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    }
  )
);
