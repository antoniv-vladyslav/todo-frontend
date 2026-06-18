'use client';

import { useGetListsQuery } from '@/entities/list/api/list-api';
import { ListCard } from '@/entities/list/ui/list-card';
import { CreateListDialog } from '@/features/list/ui/create-list-dialog';
import { ListActions } from '@/features/list/ui/list-actions';
import { Skeleton } from '@/components/ui/skeleton';

export function ListsGrid() {
  const { data: lists, isLoading, isError } = useGetListsQuery();

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Your lists</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Lists you own or collaborate on.
          </p>
        </div>
        <CreateListDialog />
      </div>

      {isLoading && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className="h-32 rounded-xl" />
          ))}
        </div>
      )}

      {isError && (
        <p className="text-sm text-destructive">Failed to load your lists.</p>
      )}

      {lists && lists.length === 0 && (
        <div className="rounded-xl border border-dashed p-10 text-center text-sm text-muted-foreground">
          You have no lists yet. Create your first one to get started.
        </div>
      )}

      {lists && lists.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
          {lists.map((list) => (
            <ListCard
              key={list.id}
              list={list}
              actions={list.isOwner ? <ListActions list={list} /> : undefined}
            />
          ))}
        </div>
      )}
    </section>
  );
}
