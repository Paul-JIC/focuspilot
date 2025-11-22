import { NextRequest, NextResponse } from 'next/server';
import { callGPT, isOpenAIConfigured } from '@/app/lib/openai';
import { getNavigatorPrompt } from '@/app/lib/prompts';
import type { Task, UserContext, EnergyLevel, NavigatorResponse } from '@/app/types';

export async function POST(request: NextRequest) {
  try {
    // Check if OpenAI is configured
    if (!isOpenAIConfigured()) {
      return NextResponse.json(
        {
          error: 'OpenAI API key not configured',
          message: 'Please add your OPENAI_API_KEY to .env.local file',
          setup_url: 'https://platform.openai.com/api-keys',
        },
        { status: 500 }
      );
    }

    const body = await request.json();
    const { tasks, userContext, currentEnergy } = body as {
      tasks: Task[];
      userContext: UserContext;
      currentEnergy?: EnergyLevel;
    };

    // Validate input
    if (!tasks || !userContext) {
      return NextResponse.json(
        { error: 'Missing required fields: tasks, userContext' },
        { status: 400 }
      );
    }

    // Generate prompt
    const prompt = getNavigatorPrompt(tasks, userContext, currentEnergy);

    // Call OpenAI
    const response = (await callGPT(prompt)) as NavigatorResponse;

    return NextResponse.json(response);
  } catch (error: any) {
    console.error('Navigator API error:', error);
    return NextResponse.json(
      {
        error: 'Failed to get navigation guidance',
        message: error.message || 'Unknown error occurred',
      },
      { status: 500 }
    );
  }
}
