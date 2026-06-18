import type { ReactNode } from 'react';
import { RoleBadge } from '@/shared/ui/role-badge';
import type { Member } from '../model/types';

export function MemberRow({
  member,
  actions,
}: {
  member: Member;
  actions?: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border p-3">
      <div className="min-w-0">
        <p className="truncate font-medium">{member.name}</p>
        <p className="truncate text-sm text-muted-foreground">{member.email}</p>
      </div>
      <div className="shrink-0">
        {actions ?? <RoleBadge role={member.role} isOwner={member.isOwner} />}
      </div>
    </div>
  );
}
