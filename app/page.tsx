'use client';

import React, { useEffect, useState } from 'react';
import { Navigator } from './components/features/Navigator';
import { DailyView } from './components/features/DailyView';
import { AddTask } from './components/features/AddTask';
import { IdeaCapture } from './components/features/IdeaCapture';
import { ActiveModule } from './components/features/ActiveModule';
import { useSupabaseStore } from './store/supabase-store';
import { LogoutButton } from './components/ui/LogoutButton';
import { Target } from 'lucide-react';

export default function Home() {
  const { hydrated, userContext, user, loading } = useSupabaseStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Prevent hydration mismatch
  if (!mounted || !hydrated || loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Target className="h-12 w-12 mx-auto mb-4 text-primary animate-pulse" />
          <p className="text-muted-foreground">Loading FocusOS...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-muted/20 pb-24">
      {/* Clean Mobile Header */}
      <header className="bg-card/95 backdrop-blur-sm border-b sticky top-0 z-10">
        <div className="px-4 sm:px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <Target className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h1 className="text-lg font-bold">FocusOS</h1>
                <p className="text-xs text-muted-foreground">
                  {new Date().toLocaleDateString('en-US', {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                  })}
                </p>
              </div>
            </div>
            <LogoutButton />
          </div>
        </div>
      </header>

      {/* Main Content - Mobile Optimized */}
      <div className="px-4 sm:px-6 py-4 sm:py-6 max-w-2xl mx-auto">
        <div className="space-y-4">
          {/* Overwhelm mode banner */}
          {userContext.overwhelmMode && (
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 rounded-lg p-4">
              <p className="font-semibold">🧘 Overwhelm Mode</p>
              <p className="text-sm text-muted-foreground">One step at a time</p>
            </div>
          )}

          {/* Primary Action: Navigator - More Prominent */}
          <Navigator />

          {/* Today's Tasks - Higher Priority on Mobile */}
          <DailyView />

          {/* Active Module Status */}
          <ActiveModule />

          {/* Quick Actions - Tabs Instead of Stacked */}
          <div className="space-y-4">
            <AddTask />
            <IdeaCapture />
          </div>
        </div>
      </div>
    </main>
  );
}
