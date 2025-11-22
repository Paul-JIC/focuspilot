import React from 'react';
import { cn } from '@/app/lib/utils';
import type { Priority, TaskCategory, EnergyLevel } from '@/app/types';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'priority' | 'category' | 'energy';
  priority?: Priority;
  category?: TaskCategory;
  energy?: EnergyLevel;
  className?: string;
}

export function Badge({
  children,
  variant = 'default',
  priority,
  category,
  energy,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        {
          'bg-secondary text-secondary-foreground': variant === 'default',
          'bg-priority-high/10 text-priority-high border border-priority-high':
            variant === 'priority' && priority === 'high',
          'bg-priority-medium/10 text-priority-medium border border-priority-medium':
            variant === 'priority' && priority === 'medium',
          'bg-priority-low/10 text-priority-low border border-priority-low':
            variant === 'priority' && priority === 'low',
          'bg-energy-high/10 text-energy-high border border-energy-high':
            variant === 'energy' && energy === 'high',
          'bg-energy-low/10 text-energy-low border border-energy-low':
            variant === 'energy' && energy === 'low',
          'bg-category-family/10 text-category-family border border-category-family':
            variant === 'category' && category === 'family',
          'bg-category-business/10 text-category-business border border-category-business':
            variant === 'category' && category === 'business',
          'bg-category-factory/10 text-category-factory border border-category-factory':
            variant === 'category' && category === 'factory',
          'bg-category-joineryos/10 text-category-joineryos border border-category-joineryos':
            variant === 'category' && category === 'joineryos',
          'bg-category-health/10 text-category-health border border-category-health':
            variant === 'category' && category === 'health',
        },
        className
      )}
    >
      {children}
    </span>
  );
}
