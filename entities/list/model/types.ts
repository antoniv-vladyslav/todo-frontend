import type { ListRole } from '@/shared/types/list-role';

export interface TodoList {
  id: string;
  name: string;
  ownerId: string;
  role: ListRole;
  isOwner: boolean;
  memberCount: number;
  taskCount: number;
  createdAt: string;
  updatedAt: string;
}
