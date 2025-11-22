'use client';

import React, { useState } from 'react';
import { FolderOpen, Archive, CheckCircle } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { TextArea } from '../ui/Input';
import { useStore } from '@/app/store';
import { formatRelativeTime } from '@/app/lib/utils';

export function ActiveModule() {
  const { activeModule, canStartNewModule, startModule, parkModule, completeModule } = useStore();
  const [isCreating, setIsCreating] = useState(false);
  const [name, setName] = useState('');
  const [notes, setNotes] = useState('');

  const handleStart = () => {
    if (!name.trim()) return;

    const success = startModule(name.trim(), notes.trim());
    if (success) {
      setName('');
      setNotes('');
      setIsCreating(false);
    }
  };

  if (activeModule) {
    return (
      <Card className="border-category-joineryos border-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FolderOpen className="h-5 w-5 text-category-joineryos" />
            Active JoineryOS Module
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div>
              <h4 className="font-semibold text-lg">{activeModule.name}</h4>
              <p className="text-sm text-muted-foreground">
                Started {formatRelativeTime(activeModule.startedAt)}
              </p>
            </div>

            {activeModule.notes && (
              <p className="text-sm bg-muted p-3 rounded-md">{activeModule.notes}</p>
            )}

            <div className="flex gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => parkModule(activeModule.id)}
                className="flex-1"
              >
                <Archive className="h-4 w-4 mr-1" />
                Park
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => completeModule(activeModule.id)}
                className="flex-1"
              >
                <CheckCircle className="h-4 w-4 mr-1" />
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
          <div className="space-y-3">
            <Input
              placeholder="Module name..."
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <TextArea
              placeholder="Notes (optional)..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
            <div className="flex gap-2">
              <Button variant="secondary" size="sm" onClick={() => setIsCreating(false)}>
                Cancel
              </Button>
              <Button variant="primary" size="sm" onClick={handleStart} className="flex-1">
                Start Module
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-dashed">
      <CardContent>
        <Button
          variant="ghost"
          size="lg"
          onClick={() => setIsCreating(true)}
          className="w-full"
        >
          <FolderOpen className="h-5 w-5 mr-2" />
          Start New JoineryOS Module
        </Button>
      </CardContent>
    </Card>
  );
}
