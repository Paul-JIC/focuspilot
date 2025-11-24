import { create } from 'zustand';
import type { AppStore, Task, Idea, ActiveModule, UserContext, WeeklyPlan } from '../types';
import { createClient } from '../lib/supabase/client';

/**
 * FocusOS Supabase Store
 * Handles all app state with Supabase sync
 */

interface SupabaseStore extends AppStore {
  user: any | null;
  loading: boolean;
  initialized: boolean;
  setUser: (user: any | null) => void;
  loadUserData: () => Promise<void>;
  syncTask: (task: Task) => Promise<void>;
  syncIdea: (idea: Idea) => Promise<void>;
  syncModule: (module: ActiveModule) => Promise<void>;
  syncUserContext: (context: UserContext) => Promise<void>;
}

export const useSupabaseStore = create<SupabaseStore>((set, get) => ({
  // Auth state
  user: null,
  loading: false,
  initialized: false,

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
    customCategories: [],
    workHours: { start: '09:00', end: '17:00' },
    familyTime: { start: '18:00', end: '21:00' },
    overwhelmMode: false,
  },

  // Set user
  setUser: (user) => set({ user }),

  // Load all user data from Supabase
  loadUserData: async () => {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      set({ initialized: true, loading: false, hydrated: true });
      return;
    }

    set({ loading: true, user });

    try {
      // Load tasks
      const { data: tasks } = (await supabase
        .from('tasks')
        .select('*')
        .order('created_at', { ascending: false })) as { data: any[] | null };

      // Load ideas
      const { data: ideas } = (await supabase
        .from('ideas')
        .select('*')
        .order('created_at', { ascending: false })) as { data: any[] | null };

      // Load modules
      const { data: modules } = (await supabase
        .from('active_modules')
        .select('*')
        .order('started_at', { ascending: false })) as { data: any[] | null };

      // Load user context
      const { data: userContextData } = (await supabase
        .from('user_contexts')
        .select('*')
        .eq('user_id', user.id)
        .single()) as { data: any | null };

      // Transform Supabase data to app format
      const transformedTasks: Task[] = (tasks || []).map((task) => ({
        id: task.id,
        text: task.text,
        category: task.category,
        priority: task.priority as 'high' | 'medium' | 'low',
        energyRequired: task.energy_required as 'high' | 'low',
        status: task.status as 'pending' | 'done',
        notes: task.notes || undefined,
        createdAt: new Date(task.created_at),
        completedAt: task.completed_at ? new Date(task.completed_at) : undefined,
        deadline: task.deadline ? new Date(task.deadline) : undefined,
        estimatedMinutes: task.estimated_minutes || undefined,
        matrixQuadrant: task.matrix_quadrant || undefined,
        substeps: (task.substeps as any[]) || [],
      }));

      const transformedIdeas: Idea[] = (ideas || []).map((idea) => ({
        id: idea.id,
        text: idea.text,
        category: idea.category || undefined,
        createdAt: new Date(idea.created_at),
        reviewDate: new Date(idea.review_date),
        reviewed: idea.reviewed,
        convertedToTask: idea.converted_to_task,
        taskId: idea.task_id || undefined,
      }));

      const transformedModules: ActiveModule[] = (modules || []).map((mod) => ({
        id: mod.id,
        name: mod.name,
        category: mod.category,
        startedAt: new Date(mod.started_at),
        notes: mod.notes || undefined,
        status: mod.status as 'active' | 'parked' | 'completed',
        parkedAt: mod.parked_at ? new Date(mod.parked_at) : undefined,
        completedAt: mod.completed_at ? new Date(mod.completed_at) : undefined,
      }));

      const activeModule = transformedModules.find((m) => m.status === 'active') || null;

      const transformedUserContext: UserContext = userContextData
        ? {
            priorities: userContextData.priorities || [],
            customCategories: userContextData.custom_categories || [],
            workHours: {
              start: userContextData.work_hours_start || '09:00',
              end: userContextData.work_hours_end || '17:00',
            },
            familyTime: {
              start: userContextData.family_time_start || '18:00',
              end: userContextData.family_time_end || '21:00',
            },
            currentEnergyLevel: userContextData.current_energy_level || undefined,
            overwhelmMode: userContextData.overwhelm_mode || false,
          }
        : get().userContext;

      set({
        tasks: transformedTasks,
        ideas: transformedIdeas,
        modules: transformedModules,
        activeModule,
        userContext: transformedUserContext,
        loading: false,
        initialized: true,
        hydrated: true,
      });
    } catch (error) {
      console.error('Error loading user data:', error);
      set({ loading: false, initialized: true, hydrated: true });
    }
  },

  // Sync task to Supabase
  syncTask: async (task) => {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const taskData = {
      id: task.id,
      user_id: user.id,
      text: task.text,
      category: task.category,
      priority: task.priority,
      energy_required: task.energyRequired,
      status: task.status,
      notes: task.notes || null,
      created_at: task.createdAt.toISOString(),
      completed_at: task.completedAt?.toISOString() || null,
      deadline: task.deadline?.toISOString() || null,
      estimated_minutes: task.estimatedMinutes || null,
      matrix_quadrant: task.matrixQuadrant || null,
      substeps: task.substeps || [],
    };

    await (supabase as any).from('tasks').upsert(taskData);
  },

  // Sync idea to Supabase
  syncIdea: async (idea) => {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const ideaData = {
      id: idea.id,
      user_id: user.id,
      text: idea.text,
      category: idea.category || null,
      created_at: idea.createdAt.toISOString(),
      review_date: idea.reviewDate.toISOString(),
      reviewed: idea.reviewed,
      converted_to_task: idea.convertedToTask || false,
      task_id: idea.taskId || null,
    };

    await (supabase as any).from('ideas').upsert(ideaData);
  },

  // Sync module to Supabase
  syncModule: async (module) => {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const moduleData = {
      id: module.id,
      user_id: user.id,
      name: module.name,
      category: module.category,
      started_at: module.startedAt.toISOString(),
      notes: module.notes || null,
      status: module.status,
      parked_at: module.parkedAt?.toISOString() || null,
      completed_at: module.completedAt?.toISOString() || null,
    };

    await (supabase as any).from('active_modules').upsert(moduleData);
  },

  // Sync user context to Supabase
  syncUserContext: async (context) => {
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const contextData = {
      user_id: user.id,
      priorities: context.priorities,
      custom_categories: context.customCategories,
      work_hours_start: context.workHours.start,
      work_hours_end: context.workHours.end,
      family_time_start: context.familyTime.start,
      family_time_end: context.familyTime.end,
      current_energy_level: context.currentEnergyLevel || null,
      overwhelm_mode: context.overwhelmMode,
    };

    await (supabase as any).from('user_contexts').upsert(contextData);
  },

  // Task management (with Supabase sync)
  addTask: async (taskData) => {
    const task: Task = {
      ...taskData,
      id: crypto.randomUUID(),
      createdAt: new Date(),
    };

    set((state) => ({
      tasks: [task, ...state.tasks],
    }));

    await get().syncTask(task);
  },

  updateTask: async (id, updates) => {
    set((state) => ({
      tasks: state.tasks.map((task) => (task.id === id ? { ...task, ...updates } : task)),
    }));

    const task = get().tasks.find((t) => t.id === id);
    if (task) await get().syncTask(task);
  },

  deleteTask: async (id) => {
    const supabase = createClient();
    await supabase.from('tasks').delete().eq('id', id);

    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== id),
    }));
  },

  completeTask: async (id) => {
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, status: 'done' as const, completedAt: new Date() } : task
      ),
    }));

    const task = get().tasks.find((t) => t.id === id);
    if (task) await get().syncTask(task);
  },

  getTodaysTasks: () => {
    const tasks = get().tasks;
    return tasks
      .filter((task) => task.status === 'pending')
      .filter(
        (task) =>
          !task.deadline || new Date(task.deadline).toDateString() === new Date().toDateString()
      )
      .sort((a, b) => {
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      })
      .slice(0, 3);
  },

  getTasksByCategory: (category) => {
    return get().tasks.filter((task) => task.category === category && task.status === 'pending');
  },

  // Idea management (with Supabase sync)
  addIdea: async (text, category) => {
    const idea: Idea = {
      id: crypto.randomUUID(),
      text,
      category,
      createdAt: new Date(),
      reviewDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      reviewed: false,
    };

    set((state) => ({
      ideas: [idea, ...state.ideas],
    }));

    await get().syncIdea(idea);
  },

  deleteIdea: async (id) => {
    const supabase = createClient();
    await supabase.from('ideas').delete().eq('id', id);

    set((state) => ({
      ideas: state.ideas.filter((idea) => idea.id !== id),
    }));
  },

  markReviewed: async (id) => {
    set((state) => ({
      ideas: state.ideas.map((idea) => (idea.id === id ? { ...idea, reviewed: true } : idea)),
    }));

    const idea = get().ideas.find((i) => i.id === id);
    if (idea) await get().syncIdea(idea);
  },

  convertToTask: async (id, taskData) => {
    const { addTask, ideas } = get();
    const idea = ideas.find((i) => i.id === id);
    if (idea) {
      await addTask(taskData);
      set((state) => ({
        ideas: state.ideas.map((i) =>
          i.id === id ? { ...i, convertedToTask: true, reviewed: true } : i
        ),
      }));
      await get().syncIdea({ ...idea, convertedToTask: true, reviewed: true });
    }
  },

  getUnreviewedIdeas: () => {
    return get().ideas.filter((idea) => !idea.reviewed);
  },

  // Module management (with Supabase sync)
  startModule: async (name, notes) => {
    if (get().activeModule !== null) {
      return false;
    }

    const module: ActiveModule = {
      id: crypto.randomUUID(),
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

    await get().syncModule(module);
    return true;
  },

  parkModule: async (id) => {
    set((state) => ({
      activeModule: null,
      modules: state.modules.map((mod) =>
        mod.id === id ? { ...mod, status: 'parked' as const, parkedAt: new Date() } : mod
      ),
    }));

    const module = get().modules.find((m) => m.id === id);
    if (module) await get().syncModule(module);
  },

  completeModule: async (id) => {
    set((state) => ({
      activeModule: null,
      modules: state.modules.map((mod) =>
        mod.id === id ? { ...mod, status: 'completed' as const, completedAt: new Date() } : mod
      ),
    }));

    const module = get().modules.find((m) => m.id === id);
    if (module) await get().syncModule(module);
  },

  canStartNewModule: () => {
    return get().activeModule === null;
  },

  // User context management (with Supabase sync)
  updateUserContext: async (updates) => {
    set((state) => ({
      userContext: {
        ...state.userContext,
        ...updates,
      },
    }));

    await get().syncUserContext(get().userContext);
  },

  // Weekly plan
  setWeeklyPlan: (plan) => {
    set({ weeklyPlan: plan });
  },

  // Hydration state
  setHydrated: (state) => {
    set({ hydrated: state });
  },
}));
