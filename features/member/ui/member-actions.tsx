'use client';

import { Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { getErrorMessage } from '@/shared/lib/get-error-message';
import {
  useRemoveMemberMutation,
  useUpdateMemberRoleMutation,
} from '@/entities/member/api/member-api';
import type { Member } from '@/entities/member/model/types';
import type { ListRole } from '@/shared/types/list-role';

export function MemberActions({
  listId,
  member,
}: {
  listId: string;
  member: Member;
}) {
  const [updateRole, { isLoading: isUpdating }] = useUpdateMemberRoleMutation();
  const [removeMember, { isLoading: isRemoving }] = useRemoveMemberMutation();

  const onRoleChange = async (role: ListRole) => {
    try {
      await updateRole({ listId, userId: member.userId, role }).unwrap();
      toast.success('Role updated');
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  const onRemove = async () => {
    try {
      await removeMember({ listId, userId: member.userId }).unwrap();
      toast.success('Collaborator removed');
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <div className="flex items-center gap-2">
      <Select
        value={member.role}
        onValueChange={(value) => onRoleChange(value as ListRole)}
        disabled={isUpdating}
      >
        <SelectTrigger className="h-8 w-28">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="ADMIN">Admin</SelectItem>
          <SelectItem value="VIEWER">Viewer</SelectItem>
        </SelectContent>
      </Select>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label="Remove member"
        onClick={onRemove}
        disabled={isRemoving}
      >
        <Trash2 className="size-4" />
      </Button>
    </div>
  );
}
