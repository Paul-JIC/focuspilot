'use client';

import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Input, TextArea } from '../ui/Input';
import { Button } from '../ui/Button';
import { useStore } from '@/app/store';
import type { TaskCategory, Priority, EnergyLevel } from '@/app/types';

const categories: TaskCategory[] = ['family', 'business', 'factory', 'joineryos', 'health'];
const priorities: Priority[] = ['high', 'medium', 'low'];
const energyLevels: EnergyLevel[] = ['high', 'low'];

export function AddTask() {
  const [isAdding, setIsAdding] = useState(false);
  const [text, setText] = useState('');
  const [notes, setNotes] = useState('');
  const [category, setCategory] = useState<TaskCategory>('business');
  const [priority, setPriority] = useState<Priority>('medium');
  const [energyRequired, setEnergyRequired] = useState<EnergyLevel>('high');
  const { addTask, getTodaysTasks } = useStore();

  const todaysTasks = getTodaysTasks();
  const canAddMore = todaysTasks.length < 3;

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
    setIsAdding(false);
  };

  if (!isAdding) {
    return (
      <Card>
        <CardContent>
          <Button
            variant="primary"
            size="lg"
            onClick={() => setIsAdding(true)}
            disabled={!canAddMore}
            className="w-full"
          >
            <Plus className="h-5 w-5 mr-2" />
            {canAddMore ? 'Add Task' : 'Daily limit reached (3 tasks)'}
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add New Task</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            placeholder="What needs to be done?"
            value={text}
            onChange={(e) => setText(e.target.value)}
            autoFocus
          />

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
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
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
                  className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    priority === p
                      ? 'bg-primary text-primary-foreground'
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
                  className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    energyRequired === e
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  }`}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsAdding(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" className="flex-1">
              Add Task
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
