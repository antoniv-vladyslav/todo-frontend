'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { useGetListQuery } from '@/entities/list/api/list-api';
import { RoleBadge } from '@/shared/ui/role-badge';
import { ListActions } from '@/features/list/ui/list-actions';
import { TaskBoard } from '@/widgets/task-board/task-board';
import { MembersPanel } from '@/widgets/members-panel/members-panel';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';

export function ListDetail({ listId }: { listId: string }) {
  const router = useRouter();
  const { data: list, isLoading, isError } = useGetListQuery(listId);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-40 w-full rounded-xl" />
      </div>
    );
  }

  if (isError || !list) {
    return (
      <div className="space-y-4">
        <BackLink />
        <p className="text-sm text-destructive">
          This list could not be found.
        </p>
      </div>
    );
  }

  const canManageTasks = list.role === 'ADMIN';

  return (
    <div className="space-y-8">
      <div>
        <BackLink />
        <div className="mt-3 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              {list.name}
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <RoleBadge role={list.role} isOwner={list.isOwner} />
              <span className="text-sm text-muted-foreground">
                {list.taskCount} tasks · {list.memberCount} members
              </span>
            </div>
          </div>
          {list.isOwner && (
            <ListActions list={list} onDeleted={() => router.replace('/')} />
          )}
        </div>
      </div>

      <TaskBoard listId={listId} canManage={canManageTasks} />

      <Separator />

      <MembersPanel listId={listId} canManage={list.isOwner} />
    </div>
  );
}

function BackLink() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
    >
      <ArrowLeft className="size-4" />
      Back to lists
    </Link>
  );
}
