'use client';

import React from 'react';
import { Calendar } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { TaskCard } from './TaskCard';
import { useStore } from '@/app/store';

export function DailyView() {
  const { getTodaysTasks } = useStore();
  const todaysTasks = getTodaysTasks();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Today's Focus (Max 3)
        </CardTitle>
      </CardHeader>
      <CardContent>
        {todaysTasks.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <p>No tasks for today.</p>
            <p className="text-sm mt-1">Add a task or ask "What should I do now?"</p>
          </div>
        ) : (
          <div className="space-y-3">
            {todaysTasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
            {todaysTasks.length === 3 && (
              <p className="text-xs text-center text-muted-foreground mt-4">
                That's your limit! Complete one before adding another.
              </p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
