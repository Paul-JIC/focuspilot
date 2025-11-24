'use client';

import React, { useState } from 'react';
import { Lightbulb } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { VoiceInput } from '../ui/VoiceInput';
import { useSupabaseStore } from '@/app/store/supabase-store';
import type { TaskCategory } from '@/app/types';
import { DEFAULT_CATEGORIES } from '@/app/types';

export function IdeaCapture() {
  const [idea, setIdea] = useState('');
  const [category, setCategory] = useState<TaskCategory | undefined>();
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const { addIdea, userContext } = useSupabaseStore();

  // Combine default and custom categories
  const allCategories = [...DEFAULT_CATEGORIES, ...(userContext.customCategories || [])];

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
    <Card className="border-yellow-200 dark:border-yellow-800 bg-gradient-to-br from-yellow-50/50 to-amber-50/50 dark:from-yellow-900/10 dark:to-amber-900/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-yellow-600 dark:text-yellow-500" />
          💡 Idea Parking Lot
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
                className="text-base flex-1 h-12"
              />
              <VoiceInput
                onTranscript={handleVoiceTranscript}
                onError={handleVoiceError}
                buttonSize="md"
              />
            </div>
            {voiceError && <p className="text-sm text-red-500">{voiceError}</p>}
          </div>

          <div className="flex flex-wrap gap-2">
            {allCategories.map((cat: string) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(category === cat ? undefined : cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all min-w-[80px] ${
                  category === cat
                    ? 'bg-yellow-600 text-white shadow-md scale-105'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <Button type="submit" variant="secondary" className="w-full h-12 text-base font-semibold">
            💾 Park It
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
