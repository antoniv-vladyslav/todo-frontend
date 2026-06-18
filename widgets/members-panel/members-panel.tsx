'use client';

import { useGetMembersQuery } from '@/entities/member/api/member-api';
import { MemberRow } from '@/entities/member/ui/member-row';
import { AddMemberDialog } from '@/features/member/ui/add-member-dialog';
import { MemberActions } from '@/features/member/ui/member-actions';
import { Skeleton } from '@/components/ui/skeleton';

export function MembersPanel({
  listId,
  canManage,
}: {
  listId: string;
  canManage: boolean;
}) {
  const { data: members, isLoading, isError } = useGetMembersQuery(listId);

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Members</h2>
        {canManage && <AddMemberDialog listId={listId} />}
      </div>

      {isLoading && (
        <div className="space-y-2">
          {Array.from({ length: 2 }).map((_, index) => (
            <Skeleton key={index} className="h-16 rounded-lg" />
          ))}
        </div>
      )}

      {isError && (
        <p className="text-sm text-destructive">Failed to load members.</p>
      )}

      {members && (
        <div className="space-y-2">
          {members.map((member) => (
            <MemberRow
              key={member.id}
              member={member}
              actions={
                canManage && !member.isOwner ? (
                  <MemberActions listId={listId} member={member} />
                ) : undefined
              }
            />
          ))}
        </div>
      )}
    </section>
  );
}
