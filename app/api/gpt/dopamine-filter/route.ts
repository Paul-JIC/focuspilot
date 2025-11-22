import { NextRequest, NextResponse } from 'next/server';
import { callGPT, isOpenAIConfigured } from '@/app/lib/openai';
import { getDopamineFilterPrompt } from '@/app/lib/prompts';
import type { Task, DopamineFilterResponse } from '@/app/types';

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
    const { requestText, currentTasks, activeModule } = body as {
      requestText: string;
      currentTasks: Task[];
      activeModule?: string;
    };

    // Validate input
    if (!requestText) {
      return NextResponse.json(
        { error: 'Missing required field: requestText' },
        { status: 400 }
      );
    }

    // Generate prompt
    const prompt = getDopamineFilterPrompt(
      requestText,
      currentTasks || [],
      activeModule
    );

    // Call OpenAI
    const response = (await callGPT(prompt)) as DopamineFilterResponse;

    return NextResponse.json(response);
  } catch (error: any) {
    console.error('Dopamine filter API error:', error);
    return NextResponse.json(
      {
        error: 'Failed to filter request',
        message: error.message || 'Unknown error occurred',
      },
      { status: 500 }
    );
  }
}
