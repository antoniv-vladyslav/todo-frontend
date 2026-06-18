'use client';

import { useParams } from 'next/navigation';
import { ListDetail } from '@/widgets/list-detail/list-detail';

export default function ListDetailPage() {
  const { listId } = useParams<{ listId: string }>();
  return <ListDetail listId={listId} />;
}
