'use client';

import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Input, TextArea } from '../ui/Input';
import { Button } from '../ui/Button';
import { VoiceInput } from '../ui/VoiceInput';
import { useSupabaseStore } from '@/app/store/supabase-store';
import type { TaskCategory, Priority, EnergyLevel } from '@/app/types';
import { DEFAULT_CATEGORIES } from '@/app/types';

const priorities: Priority[] = ['high', 'medium', 'low'];
const energyLevels: EnergyLevel[] = ['high', 'low'];

export function AddTask() {
  const [isAdding, setIsAdding] = useState(false);
  const [text, setText] = useState('');
  const [notes, setNotes] = useState('');
  const [category, setCategory] = useState<TaskCategory>('business');
  const [priority, setPriority] = useState<Priority>('medium');
  const [energyRequired, setEnergyRequired] = useState<EnergyLevel>('high');
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const { addTask, getTodaysTasks, userContext } = useSupabaseStore();

  const todaysTasks = getTodaysTasks();
  const canAddMore = todaysTasks.length < 3;

  // Combine default and custom categories
  const allCategories = [...DEFAULT_CATEGORIES, ...(userContext.customCategories || [])];

  const handleVoiceTranscript = (transcript: string) => {
    setText(transcript);
    setVoiceError(null);
  };

  const handleVoiceError = (error: string) => {
    setVoiceError(error);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    addTask({
      text: text.trim(),
      category,
      priority,
      energyRequired,
      status: 'pending',
      notes: notes.trim() || undefined,
    });

    setText('');
    setNotes('');
    setVoiceError(null);
    setIsAdding(false);
  };

  if (!isAdding) {
    return (
      <Button
        variant="primary"
        onClick={() => setIsAdding(true)}
        disabled={!canAddMore}
        className="w-full h-14 text-lg font-semibold shadow-lg"
      >
        <Plus className="h-6 w-6 mr-2" />
        {canAddMore ? 'Add New Task' : 'Daily limit reached (3/3)'}
      </Button>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add New Task</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Task input with voice */}
          <div className="space-y-2">
            <div className="flex gap-2">
              <Input
                placeholder="What needs to be done?"
                value={text}
                onChange={(e) => setText(e.target.value)}
                autoFocus
                className="flex-1"
              />
              <VoiceInput
                onTranscript={handleVoiceTranscript}
                onError={handleVoiceError}
                buttonSize="md"
              />
            </div>
            {voiceError && <p className="text-sm text-red-500">{voiceError}</p>}
          </div>

          <TextArea
            placeholder="Notes (optional)..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={2}
          />

          {/* Category */}
          <div>
            <label className="text-sm font-medium mb-2 block">Category</label>
            <div className="flex flex-wrap gap-2">
              {allCategories.map((cat: string) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all min-w-[80px] ${
                    category === cat
                      ? 'bg-primary text-primary-foreground shadow-md scale-105'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Priority */}
          <div>
            <label className="text-sm font-medium mb-2 block">Priority</label>
            <div className="flex gap-2">
              {priorities.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  className={`flex-1 px-4 py-3 rounded-lg text-sm font-semibold transition-all ${
                    priority === p
                      ? 'bg-primary text-primary-foreground shadow-md scale-105'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Energy */}
          <div>
            <label className="text-sm font-medium mb-2 block">Energy Required</label>
            <div className="flex gap-2">
              {energyLevels.map((e) => (
                <button
                  key={e}
                  type="button"
                  onClick={() => setEnergyRequired(e)}
                  className={`flex-1 px-4 py-3 rounded-lg text-sm font-semibold transition-all ${
                    energyRequired === e
                      ? 'bg-primary text-primary-foreground shadow-md scale-105'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  }`}
                >
                  {e === 'high' ? '⚡ High' : '🔋 Low'}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsAdding(false)}
              className="px-6"
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" className="flex-1 h-12 text-base font-semibold">
              Add Task
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
