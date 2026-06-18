import { Badge } from '@/components/ui/badge';
import type { ListRole } from '@/shared/types/list-role';

export function RoleBadge({
  role,
  isOwner,
}: {
  role: ListRole;
  isOwner?: boolean;
}) {
  if (isOwner) {
    return <Badge>Owner</Badge>;
  }

  if (role === 'ADMIN') {
    return <Badge variant="secondary">Admin</Badge>;
  }

  return <Badge variant="outline">Viewer</Badge>;
}
