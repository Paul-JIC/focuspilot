'use client';

import React, { useState } from 'react';
import { FolderOpen, Archive, CheckCircle } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { TextArea } from '../ui/Input';
import { useSupabaseStore } from '@/app/store/supabase-store';
import { formatRelativeTime } from '@/app/lib/utils';

export function ActiveModule() {
  const { activeModule, canStartNewModule, startModule, parkModule, completeModule } =
    useSupabaseStore();
  const [isCreating, setIsCreating] = useState(false);
  const [name, setName] = useState('');
  const [notes, setNotes] = useState('');

  const handleStart = async () => {
    if (!name.trim()) return;

    const success = await startModule(name.trim(), notes.trim());
    if (success) {
      setName('');
      setNotes('');
      setIsCreating(false);
    }
  };

  if (activeModule) {
    return (
      <Card className="border-category-joineryos border-2 bg-gradient-to-br from-purple-50/50 to-blue-50/50 dark:from-purple-900/10 dark:to-blue-900/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FolderOpen className="h-5 w-5 text-category-joineryos" />
            📂 Active JoineryOS Module
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="font-bold text-lg mb-1">{activeModule.name}</h4>
              <p className="text-sm text-muted-foreground">
                Started {formatRelativeTime(activeModule.startedAt)}
              </p>
            </div>

            {activeModule.notes && (
              <p className="text-sm bg-muted/50 p-3 rounded-lg leading-relaxed">
                {activeModule.notes}
              </p>
            )}

            <div className="flex gap-3">
              <Button
                variant="secondary"
                onClick={() => parkModule(activeModule.id)}
                className="flex-1 h-12"
              >
                <Archive className="h-5 w-5 mr-2" />
                Park
              </Button>
              <Button
                variant="primary"
                onClick={() => completeModule(activeModule.id)}
                className="flex-1 h-12"
              >
                <CheckCircle className="h-5 w-5 mr-2" />
                Complete
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!canStartNewModule()) {
    return (
      <Card className="border-destructive">
        <CardContent>
          <p className="text-destructive font-medium">
            One Active Module Rule: Complete or park your current module before starting a new one.
          </p>
        </CardContent>
      </Card>
    );
  }

  if (isCreating) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Start New JoineryOS Module</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Input
              placeholder="Module name..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-12 text-base"
              autoFocus
            />
            <TextArea
              placeholder="Notes (optional)..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="text-base"
            />
            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setIsCreating(false)} className="px-6">
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={handleStart}
                className="flex-1 h-12 text-base font-semibold"
              >
                Start Module
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-dashed border-2">
      <CardContent className="py-4">
        <Button
          variant="ghost"
          onClick={() => setIsCreating(true)}
          className="w-full h-14 text-base font-medium"
        >
          <FolderOpen className="h-5 w-5 mr-2" />
          Start New JoineryOS Module
        </Button>
      </CardContent>
    </Card>
  );
}
