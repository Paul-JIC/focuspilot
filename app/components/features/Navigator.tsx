'use client';

import React, { useState } from 'react';
import { Compass, Loader2 } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { useSupabaseStore } from '@/app/store/supabase-store';
import type { NavigatorResponse, EnergyLevel } from '@/app/types';

export function Navigator() {
  const { tasks, userContext } = useSupabaseStore();
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<NavigatorResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [currentEnergy, setCurrentEnergy] = useState<EnergyLevel>('high');

  const handleNavigate = async () => {
    setLoading(true);
    setError(null);

    try {
      const pendingTasks = tasks.filter((t) => t.status === 'pending');

      const res = await fetch('/api/gpt/navigator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tasks: pendingTasks,
          userContext,
          currentEnergy,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || 'Failed to get navigation');
      }

      const data = await res.json();
      setResponse(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-primary/30 bg-gradient-to-br from-primary/5 to-primary/10">
      <CardContent className="pt-6">
        <div className="space-y-4">
          {/* Title */}
          <div className="flex items-center justify-center gap-2 mb-1">
            <Compass className="h-6 w-6 text-primary" />
            <h2 className="text-xl font-bold text-center">What should I do now?</h2>
          </div>

          {/* Energy level selector - Bigger touch targets */}
          <div className="flex items-center justify-center gap-3">
            <span className="text-sm font-medium text-muted-foreground">Energy:</span>
            <button
              onClick={() => setCurrentEnergy('high')}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all min-w-[80px] touch-target ${
                currentEnergy === 'high'
                  ? 'bg-green-500 text-white shadow-md scale-105'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              ⚡ High
            </button>
            <button
              onClick={() => setCurrentEnergy('low')}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all min-w-[80px] touch-target ${
                currentEnergy === 'low'
                  ? 'bg-orange-500 text-white shadow-md scale-105'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              🔋 Low
            </button>
          </div>

          {/* Main button - Larger and more prominent */}
          <Button
            variant="primary"
            onClick={handleNavigate}
            disabled={loading}
            className="w-full h-14 text-lg font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            {loading ? (
              <>
                <Loader2 className="h-6 w-6 mr-2 animate-spin" />
                Thinking...
              </>
            ) : (
              <>
                <Compass className="h-6 w-6 mr-2" />
                Tell me what to do
              </>
            )}
          </Button>

          {/* Response display */}
          {response && (
            <div className="bg-primary/5 border border-primary rounded-lg p-4 space-y-2">
              <h4 className="font-semibold text-lg">Your next action:</h4>
              <p className="text-base">{response.nextAction}</p>

              <div className="flex gap-4 text-sm text-muted-foreground">
                <span>⏱️ {response.duration}</span>
                <span>→ {response.afterThat}</span>
              </div>

              <p className="text-xs text-muted-foreground italic border-t pt-2 mt-2">
                {response.reasoning}
              </p>
            </div>
          )}

          {/* Error display */}
          {error && (
            <div className="bg-destructive/10 border border-destructive rounded-lg p-4">
              <p className="text-sm text-destructive">{error}</p>
              {error.includes('API key') && (
                <p className="text-xs mt-2">
                  Get your API key from:{' '}
                  <a
                    href="https://platform.openai.com/api-keys"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    OpenAI Platform
                  </a>
                </p>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
