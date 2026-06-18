'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { ListTodo } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLogoutMutation } from '@/features/auth/api/auth-api';
import { loggedOut, selectCurrentUser } from '@/features/auth/model/auth-slice';
import { ThemeToggle } from './theme-toggle';

export function Header() {
  const router = useRouter();
  const dispatch = useDispatch();
  const user = useSelector(selectCurrentUser);
  const [logout, { isLoading }] = useLogoutMutation();

  const onLogout = async () => {
    await logout()
      .unwrap()
      .catch(() => undefined);
    dispatch(loggedOut());
    router.replace('/login');
  };

  return (
    <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <ListTodo className="size-5 text-primary" />
          Task Manager
        </Link>
        <div className="flex items-center gap-2">
          {user && (
            <span className="hidden text-sm text-muted-foreground sm:inline">
              {user.name}
            </span>
          )}
          <ThemeToggle />
          <Button
            variant="outline"
            size="sm"
            onClick={onLogout}
            disabled={isLoading}
          >
            Sign out
          </Button>
        </div>
      </div>
    </header>
  );
}
