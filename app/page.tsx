'use client';

import React, { useEffect, useState } from 'react';
import { Navigator } from './components/features/Navigator';
import { DailyView } from './components/features/DailyView';
import { AddTask } from './components/features/AddTask';
import { IdeaCapture } from './components/features/IdeaCapture';
import { ActiveModule } from './components/features/ActiveModule';
import { useStore } from './store';
import { Target } from 'lucide-react';

export default function Home() {
  const { hydrated, userContext } = useStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Prevent hydration mismatch
  if (!mounted || !hydrated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Target className="h-12 w-12 mx-auto mb-4 text-primary animate-pulse" />
          <p className="text-muted-foreground">Loading FocusPilot...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <Target className="h-6 w-6 text-primary" />
              FocusPilot
            </h1>
            <div className="text-sm text-muted-foreground">
              {new Date().toLocaleDateString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric',
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6 max-w-4xl">
        <div className="space-y-6">
          {/* Overwhelm mode banner */}
          {userContext.overwhelmMode && (
            <div className="bg-yellow-100 dark:bg-yellow-900/20 border-2 border-yellow-500 rounded-lg p-4 text-center">
              <p className="text-lg font-semibold">🧘 Overwhelm Mode Active</p>
              <p className="text-sm">Taking it one simple step at a time</p>
            </div>
          )}

          {/* Primary Action: Navigator */}
          <Navigator />

          {/* Active Module Status */}
          <ActiveModule />

          {/* Today's Tasks */}
          <DailyView />

          {/* Quick Actions */}
          <div className="grid grid-cols-1 gap-6">
            <AddTask />
            <IdeaCapture />
          </div>

          {/* Help Text */}
          <div className="bg-muted/50 rounded-lg p-6 text-sm text-muted-foreground">
            <h3 className="font-semibold text-foreground mb-2">How FocusPilot Works:</h3>
            <ul className="space-y-1 list-disc list-inside">
              <li><strong>One thing at a time:</strong> Max 3 tasks per day</li>
              <li><strong>"What should I do now?"</strong> - AI picks your next action based on energy, time, and priorities</li>
              <li><strong>Idea Parking Lot:</strong> Capture ideas without derailing your focus</li>
              <li><strong>One Active Module Rule:</strong> Only one JoineryOS project at a time</li>
            </ul>
            <p className="mt-3 text-xs">
              Need to set up your OpenAI API key? Add it to <code className="bg-background px-1 rounded">.env.local</code> - get one from{' '}
              <a
                href="https://platform.openai.com/api-keys"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                OpenAI Platform
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-12 pb-6 text-center text-sm text-muted-foreground">
        <p>FocusPilot - Your ADHD Executive Function Assistant</p>
      </footer>
    </main>
  );
}
