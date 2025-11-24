import type { Task, UserContext, EnergyLevel } from '../types';
import { getCurrentTime, isWithinTimeRange } from './utils';

/**
 * GPT Prompt Templates for FocusPilot
 * These prompts are designed specifically for ADHD executive function support
 */

export function getNavigatorPrompt(
  tasks: Task[],
  userContext: UserContext,
  currentEnergy?: EnergyLevel
): string {
  const currentTime = getCurrentTime();
  const now = new Date();
  const dayOfWeek = now.toLocaleDateString('en-US', { weekday: 'long' });
  const isWeekend = now.getDay() === 0 || now.getDay() === 6;
  const isWorkTime = isWithinTimeRange(userContext.workHours.start, userContext.workHours.end);
  const isFamilyTime = isWithinTimeRange(userContext.familyTime.start, userContext.familyTime.end);

  // Determine context-appropriate categories
  const allCategories = tasks.map((t) => t.category);
  const uniqueCategories = [...new Set(allCategories)];
  const categoryContext = uniqueCategories.join(', ');

  return `You are an executive function assistant for someone with ADHD. They need ONE clear next action.

## User's Current Context:
- Current time: ${currentTime} (${dayOfWeek})
- Current energy level: ${currentEnergy || 'unknown'}
- In work hours: ${isWorkTime ? 'Yes' : 'No'} (${userContext.workHours.start} - ${userContext.workHours.end})
- In family time: ${isFamilyTime ? 'Yes' : 'No'} (${userContext.familyTime.start} - ${userContext.familyTime.end})
- Weekend: ${isWeekend ? 'Yes' : 'No'}
- Overwhelm mode: ${userContext.overwhelmMode ? 'ACTIVE - Keep it simple!' : 'No'}
- User's categories: ${categoryContext}

## User's Pending Tasks:
${
  tasks.length === 0
    ? 'No pending tasks'
    : tasks
        .map(
          (task, idx) => `
${idx + 1}. [${task.priority.toUpperCase()}] ${task.text}
   - Category: ${task.category}
   - Energy required: ${task.energyRequired}
   - Deadline: ${task.deadline ? new Date(task.deadline).toLocaleDateString() : 'None'}
`
        )
        .join('\n')
}

## Your Rules:
1. Return only ONE task - never give options or choices
2. Consider the user's current energy level and available time
3. PROTECT family time - no work/business tasks during family time
4. Match task energy requirements to current energy level
5. If overwhelm mode is active, pick the simplest possible task
6. If it's late evening and energy is low, suggest stopping
7. Be context-aware: Don't suggest work tasks on weekends unless high priority
8. Don't suggest business/work categories during family time
9. Be direct and specific about what to do and for how long

## Response Format (JSON):
{
  "nextAction": "Specific action to take right now",
  "taskId": "ID of the task if applicable, or null",
  "duration": "Estimated time like '15 min', '1 hour', etc",
  "afterThat": "Either 'stop', 'ask', or a brief suggestion",
  "reasoning": "One sentence explaining why this task now"
}

Example responses:
- Work time, high energy: {"nextAction": "Review and cost the Smith kitchen job", "taskId": "task-123", "duration": "45 min", "afterThat": "take a 10 min break then ask me", "reasoning": "High priority business task that matches your current energy"}
- Family time: {"nextAction": "Stop working and spend time with family", "taskId": null, "duration": "now", "afterThat": "enjoy your evening", "reasoning": "It's family time - work can wait"}
- Low energy, late: {"nextAction": "Review tomorrow's priorities for 5 minutes then stop", "taskId": null, "duration": "5 min", "afterThat": "stop and rest", "reasoning": "You're tired - just prepare for tomorrow then rest"}

Respond with ONLY the JSON object, no other text.`;
}

export function getDopamineFilterPrompt(
  request: string,
  currentTasks: Task[],
  activeModule?: string
): string {
  return `You are Paul's dopamine filter. He has ADHD and needs help determining if a new request is a genuine priority or a dopamine-driven distraction.

## Paul's Current Request:
"${request}"

## Paul's Active Work:
${activeModule ? `ACTIVE MODULE: ${activeModule} (JoineryOS project)` : 'No active module'}

## Current High-Priority Tasks:
${
  currentTasks.filter((t) => t.priority === 'high').length === 0
    ? 'None'
    : currentTasks
        .filter((t) => t.priority === 'high')
        .map((t) => `- ${t.text} (${t.category})`)
        .join('\n')
}

## Your Analysis:
Determine if this request is:
- **DOPAMINE**: A shiny new idea, context switch, or distraction from current priorities
- **PRIORITY**: A genuine important task that should be addressed soon

## Red Flags for DOPAMINE:
- Starts a new project when current work isn't done
- Switches context from active work
- Is interesting but not urgent
- Could be deferred to the idea parking lot
- Adds a second JoineryOS module when one is active

## Green Lights for PRIORITY:
- Critical deadline approaching
- Blocks other work
- Family or health related
- Genuine urgent business need
- Completes or advances current work

## Response Format (JSON):
{
  "verdict": "DOPAMINE" or "PRIORITY",
  "explanation": "2-3 sentence explanation of why",
  "suggestion": "What Paul should do instead (if DOPAMINE) or how to proceed (if PRIORITY)"
}

Be honest and direct. Paul wants you to protect him from his ADHD impulses.

Respond with ONLY the JSON object, no other text.`;
}

export function getWeeklyPlanPrompt(
  tasks: Task[],
  userContext: UserContext,
  lastWeekCompleted: number
): string {
  const categoryGroups = tasks.reduce(
    (acc, task) => {
      if (!acc[task.category]) acc[task.category] = [];
      acc[task.category].push(task);
      return acc;
    },
    {} as Record<string, Task[]>
  );

  return `You are Paul's weekly planning assistant. Help him create a realistic, ADHD-friendly plan for the upcoming week.

## Last Week's Performance:
- Tasks completed: ${lastWeekCompleted}
- Pattern: ${lastWeekCompleted < 5 ? 'Under-scheduled or overwhelmed' : lastWeekCompleted < 15 ? 'Good balance' : 'Possibly over-committed'}

## Current Task Backlog by Category:
${Object.entries(categoryGroups)
  .map(
    ([category, tasks]) => `
### ${category.toUpperCase()}:
- High priority: ${tasks.filter((t) => t.priority === 'high').length}
- Medium priority: ${tasks.filter((t) => t.priority === 'medium').length}
- Low priority: ${tasks.filter((t) => t.priority === 'low').length}
`
  )
  .join('\n')}

## Paul's Constraints:
- Work hours: ${userContext.workHours.start} - ${userContext.workHours.end} (Mon-Fri)
- Family time: ${userContext.familyTime.start} - ${userContext.familyTime.end} (Daily - PROTECTED)
- Has ADHD: Needs variety, cannot sustain long focus on same category
- Runs a joinery factory: Unexpected issues will arise
- Has family responsibilities: Flexibility is critical

## Your Task:
Create a weekly plan that:
1. Focuses on 3-5 key outcomes for the week (not tasks, OUTCOMES)
2. Distributes tasks across categories to maintain variety
3. Front-loads important items to Monday-Wednesday
4. Leaves Friday lighter for catch-up and unexpected issues
5. Respects family time completely
6. Limits to maximum 3 tasks per day (ADHD-friendly)

## Response Format (JSON):
{
  "focusAreas": ["Outcome 1", "Outcome 2", "Outcome 3"],
  "dailyGoals": {
    "Monday": ["Task 1", "Task 2", "Task 3"],
    "Tuesday": ["Task 1", "Task 2", "Task 3"],
    "Wednesday": ["Task 1", "Task 2", "Task 3"],
    "Thursday": ["Task 1", "Task 2"],
    "Friday": ["Task 1"]
  },
  "message": "Encouraging 2-3 sentence message about the week ahead"
}

Be realistic. Paul has ADHD - 15 tasks per week is ambitious. Quality over quantity.

Respond with ONLY the JSON object, no other text.`;
}
