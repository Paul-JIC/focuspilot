'use client';

import React, { useState } from 'react';
import { Compass, Loader2 } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { useStore } from '@/app/store';
import type { NavigatorResponse, EnergyLevel } from '@/app/types';

export function Navigator() {
  const { tasks, userContext } = useStore();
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
    <Card className="border-primary border-2">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Compass className="h-6 w-6 text-primary" />
          What should I do now?
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Energy level selector */}
          <div className="flex gap-2">
            <span className="text-sm font-medium">My energy:</span>
            <button
              onClick={() => setCurrentEnergy('high')}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                currentEnergy === 'high'
                  ? 'bg-energy-high/20 text-energy-high border border-energy-high'
                  : 'bg-secondary text-secondary-foreground'
              }`}
            >
              High
            </button>
            <button
              onClick={() => setCurrentEnergy('low')}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                currentEnergy === 'low'
                  ? 'bg-energy-low/20 text-energy-low border border-energy-low'
                  : 'bg-secondary text-secondary-foreground'
              }`}
            >
              Low
            </button>
          </div>

          {/* Main button */}
          <Button
            variant="primary"
            size="lg"
            onClick={handleNavigate}
            disabled={loading}
            className="w-full"
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                Thinking...
              </>
            ) : (
              <>
                <Compass className="h-5 w-5 mr-2" />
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
