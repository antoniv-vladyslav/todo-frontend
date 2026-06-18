'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import {
  useGetTasksQuery,
  useToggleTaskMutation,
} from '@/entities/task/api/task-api';
import { TaskItem } from '@/entities/task/ui/task-item';
import { TaskFormDialog } from '@/features/task/ui/task-form-dialog';
import { TaskActions } from '@/features/task/ui/task-actions';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export function TaskBoard({
  listId,
  canManage,
}: {
  listId: string;
  canManage: boolean;
}) {
  const { data: tasks, isLoading, isError } = useGetTasksQuery(listId);
  const [toggleTask] = useToggleTaskMutation();
  const [createOpen, setCreateOpen] = useState(false);

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Tasks</h2>
        {canManage && (
          <Button size="sm" onClick={() => setCreateOpen(true)}>
            <Plus className="size-4" />
            New task
          </Button>
        )}
      </div>

      {isLoading && (
        <div className="space-y-2">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className="h-14 rounded-lg" />
          ))}
        </div>
      )}

      {isError && (
        <p className="text-sm text-destructive">Failed to load tasks.</p>
      )}

      {tasks && tasks.length === 0 && (
        <div className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
          No tasks yet.
        </div>
      )}

      {tasks && tasks.length > 0 && (
        <div className="space-y-2">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              canToggle
              onToggle={(completed) =>
                toggleTask({ listId, taskId: task.id, completed })
              }
              actions={canManage ? <TaskActions task={task} /> : undefined}
            />
          ))}
        </div>
      )}

      {canManage && (
        <TaskFormDialog
          listId={listId}
          open={createOpen}
          onOpenChange={setCreateOpen}
        />
      )}
    </section>
  );
}
