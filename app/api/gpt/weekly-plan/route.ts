import { NextRequest, NextResponse } from 'next/server';
import { callGPT, isOpenAIConfigured } from '@/app/lib/openai';
import { getWeeklyPlanPrompt } from '@/app/lib/prompts';
import { getWeekStart, generateId } from '@/app/lib/utils';
import type { Task, UserContext, WeeklyPlan } from '@/app/types';

export async function POST(request: NextRequest) {
  try {
    // Check if OpenAI is configured
    if (!isOpenAIConfigured()) {
      return NextResponse.json(
        {
          error: 'OpenAI API key not configured',
          message: 'Please add your OPENAI_API_KEY to .env.local file',
        },
        { status: 500 }
      );
    }

    const body = await request.json();
    const { tasks, userContext, lastWeekCompleted } = body as {
      tasks: Task[];
      userContext: UserContext;
      lastWeekCompleted?: number;
    };

    // Validate input
    if (!tasks || !userContext) {
      return NextResponse.json(
        { error: 'Missing required fields: tasks, userContext' },
        { status: 400 }
      );
    }

    // Generate prompt
    const prompt = getWeeklyPlanPrompt(
      tasks,
      userContext,
      lastWeekCompleted || 0
    );

    // Call OpenAI
    const gptResponse = await callGPT(prompt);

    // Format response as WeeklyPlan
    const weeklyPlan: WeeklyPlan = {
      id: generateId(),
      weekStarting: getWeekStart(),
      generatedAt: new Date(),
      focusAreas: gptResponse.focusAreas,
      dailyGoals: gptResponse.dailyGoals,
      gptSuggestions: gptResponse.message,
    };

    return NextResponse.json({
      plan: weeklyPlan,
      message: gptResponse.message,
    });
  } catch (error: any) {
    console.error('Weekly plan API error:', error);
    return NextResponse.json(
      {
        error: 'Failed to generate weekly plan',
        message: error.message || 'Unknown error occurred',
      },
      { status: 500 }
    );
  }
}
