'use client';

import React from 'react';
import { Calendar } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { TaskCard } from './TaskCard';
import { useSupabaseStore } from '@/app/store/supabase-store';

export function DailyView() {
  const { getTodaysTasks } = useSupabaseStore();
  const todaysTasks = getTodaysTasks();

  return (
    <Card className="border-blue-200 dark:border-blue-800">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-blue-600 dark:text-blue-500" />
          🎯 Today's Focus ({todaysTasks.length}/3)
        </CardTitle>
      </CardHeader>
      <CardContent>
        {todaysTasks.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <div className="text-4xl mb-3">📋</div>
            <p className="text-base font-medium mb-1">No tasks for today</p>
            <p className="text-sm">Add a task or ask "What should I do now?"</p>
          </div>
        ) : (
          <div className="space-y-3">
            {todaysTasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
            {todaysTasks.length === 3 && (
              <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-3 text-center mt-4">
                <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                  ✅ That's your limit! Complete one before adding another.
                </p>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
