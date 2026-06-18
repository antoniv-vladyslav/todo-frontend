'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { getErrorMessage } from '@/shared/lib/get-error-message';
import {
  useCreateTaskMutation,
  useUpdateTaskMutation,
} from '@/entities/task/api/task-api';
import type { Task } from '@/entities/task/model/types';

const schema = z.object({
  title: z.string().min(1, 'Title is required').max(160, 'Title is too long'),
  description: z.string().max(2000, 'Description is too long').optional(),
});

type Values = z.infer<typeof schema>;

export function TaskFormDialog({
  listId,
  task,
  open,
  onOpenChange,
}: {
  listId: string;
  task?: Task;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const isEdit = Boolean(task);
  const [createTask, { isLoading: isCreating }] = useCreateTaskMutation();
  const [updateTask, { isLoading: isUpdating }] = useUpdateTaskMutation();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { title: '', description: '' },
  });

  useEffect(() => {
    if (open) {
      reset({ title: task?.title ?? '', description: task?.description ?? '' });
    }
  }, [open, task, reset]);

  const onSubmit = handleSubmit(async (values) => {
    const description = values.description?.trim() ? values.description : '';
    try {
      if (task) {
        await updateTask({
          listId,
          taskId: task.id,
          title: values.title,
          description,
        }).unwrap();
        toast.success('Task updated');
      } else {
        await createTask({ listId, title: values.title, description }).unwrap();
        toast.success('Task created');
      }
      onOpenChange(false);
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEdit ? 'Edit task' : 'New task'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="task-title">Title</Label>
            <Input id="task-title" autoFocus {...register('title')} />
            {errors.title && (
              <p className="text-sm text-destructive">{errors.title.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="task-description">Description</Label>
            <Textarea id="task-description" rows={3} {...register('description')} />
            {errors.description && (
              <p className="text-sm text-destructive">
                {errors.description.message}
              </p>
            )}
          </div>
          <DialogFooter>
            <Button type="submit" disabled={isCreating || isUpdating}>
              {isEdit ? 'Save changes' : 'Create task'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
