'use client';

import React from 'react';
import { Check, Trash2 } from 'lucide-react';
import { Card, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import type { Task } from '@/app/types';
import { formatRelativeTime } from '@/app/lib/utils';
import { useSupabaseStore } from '@/app/store/supabase-store';

interface TaskCardProps {
  task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
  const { completeTask, deleteTask } = useSupabaseStore();

  return (
    <Card className="hover:shadow-lg transition-all border-l-4 border-l-primary/50">
      <CardContent className="py-4">
        <div className="flex items-start gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => completeTask(task.id)}
            className="mt-1 p-2 h-11 w-11 rounded-full hover:bg-green-500/10 hover:text-green-600"
            title="Complete task"
          >
            <Check className="h-6 w-6" />
          </Button>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap gap-2 mb-2">
              <Badge variant="priority" priority={task.priority}>
                {task.priority}
              </Badge>
              <Badge variant="category" category={task.category}>
                {task.category}
              </Badge>
              <Badge variant="energy" energy={task.energyRequired}>
                {task.energyRequired === 'high' ? '⚡' : '🔋'} {task.energyRequired}
              </Badge>
            </div>

            <p className="text-base font-semibold mb-1 leading-snug">{task.text}</p>

            {task.notes && (
              <p className="text-sm text-muted-foreground mb-2 leading-relaxed">{task.notes}</p>
            )}

            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span>{formatRelativeTime(task.createdAt)}</span>
              {task.deadline && <span>Due: {new Date(task.deadline).toLocaleDateString()}</span>}
            </div>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => deleteTask(task.id)}
            className="mt-1 p-2 h-11 w-11 rounded-full text-destructive hover:bg-destructive/10"
            title="Delete task"
          >
            <Trash2 className="h-5 w-5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
