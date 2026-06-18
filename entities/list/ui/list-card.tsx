import Link from 'next/link';
import type { ReactNode } from 'react';
import { Card } from '@/components/ui/card';
import { RoleBadge } from '@/shared/ui/role-badge';
import type { TodoList } from '../model/types';

export function ListCard({
  list,
  actions,
}: {
  list: TodoList;
  actions?: ReactNode;
}) {
  return (
    <Card className="relative gap-0 p-0 transition-colors hover:border-primary/40">
      {actions && <div className="absolute top-2 right-2 z-10">{actions}</div>}
      <Link href={`/lists/${list.id}`} className="block p-5">
        <h3 className="truncate pr-6 font-medium">{list.name}</h3>
        <div className="mt-2">
          <RoleBadge role={list.role} isOwner={list.isOwner} />
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          {list.taskCount} tasks · {list.memberCount} members
        </p>
      </Link>
    </Card>
  );
}
