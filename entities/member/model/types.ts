import type { ListRole } from '@/shared/types/list-role';

export interface Member {
  id: string;
  userId: string;
  name: string;
  email: string;
  role: ListRole;
  isOwner: boolean;
  createdAt: string;
}
