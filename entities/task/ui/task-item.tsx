import type { ReactNode } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import type { Task } from '../model/types';

export function TaskItem({
  task,
  canToggle,
  onToggle,
  actions,
}: {
  task: Task;
  canToggle?: boolean;
  onToggle?: (completed: boolean) => void;
  actions?: ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 rounded-lg border p-3">
      <Checkbox
        checked={task.completed}
        disabled={!canToggle}
        onCheckedChange={(value) => onToggle?.(value === true)}
        className="mt-0.5"
        aria-label={`Mark ${task.title} as ${task.completed ? 'incomplete' : 'complete'}`}
      />
      <div className="min-w-0 flex-1">
        <p
          className={cn(
            'font-medium break-words',
            task.completed && 'text-muted-foreground line-through',
          )}
        >
          {task.title}
        </p>
        {task.description && (
          <p className="mt-0.5 text-sm break-words text-muted-foreground">
            {task.description}
          </p>
        )}
      </div>
      {actions && <div className="shrink-0">{actions}</div>}
    </div>
  );
}
