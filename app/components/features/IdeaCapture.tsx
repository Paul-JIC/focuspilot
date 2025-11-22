'use client';

import React, { useState } from 'react';
import { Lightbulb } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { VoiceInput } from '../ui/VoiceInput';
import { useStore } from '@/app/store';
import type { TaskCategory } from '@/app/types';
import { DEFAULT_CATEGORIES } from '@/app/types';

export function IdeaCapture() {
  const [idea, setIdea] = useState('');
  const [category, setCategory] = useState<TaskCategory | undefined>();
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const { addIdea, userContext } = useStore();

  // Combine default and custom categories
  const allCategories = [
    ...DEFAULT_CATEGORIES,
    ...(userContext.customCategories || [])
  ];

  const handleVoiceTranscript = (transcript: string) => {
    setIdea(transcript);
    setVoiceError(null);
  };

  const handleVoiceError = (error: string) => {
    setVoiceError(error);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!idea.trim()) return;

    addIdea(idea.trim(), category);
    setIdea('');
    setCategory(undefined);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5" />
          Idea Parking Lot
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-3">
          {/* Idea input with voice */}
          <div className="space-y-2">
            <div className="flex gap-2">
              <Input
                placeholder="Quick idea... (we'll review it later)"
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                className="text-base flex-1"
              />
              <VoiceInput
                onTranscript={handleVoiceTranscript}
                onError={handleVoiceError}
                buttonSize="sm"
              />
            </div>
            {voiceError && (
              <p className="text-xs text-red-500">{voiceError}</p>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {allCategories.map((cat: string) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(category === cat ? undefined : cat)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  category === cat
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <Button type="submit" variant="secondary" size="sm" className="w-full">
            Park It
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
