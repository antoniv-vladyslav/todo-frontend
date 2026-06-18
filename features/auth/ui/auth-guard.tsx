'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { Loader2 } from 'lucide-react';
import { authStorage } from '@/shared/lib/auth-storage';
import { useGetMeQuery } from '../api/auth-api';
import { selectIsAuthenticated } from '../model/auth-slice';

export function AuthGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const isAuthenticated = useSelector(selectIsAuthenticated);

  useEffect(() => {
    setMounted(true);
  }, []);

  const hasToken = mounted && authStorage.getAccessToken() !== null;
  const { isLoading, isError } = useGetMeQuery(undefined, { skip: !hasToken });

  useEffect(() => {
    if (mounted && !hasToken) {
      router.replace('/login');
    }
  }, [mounted, hasToken, router]);

  useEffect(() => {
    if (hasToken && isError && !isAuthenticated) {
      router.replace('/login');
    }
  }, [hasToken, isError, isAuthenticated, router]);

  if (!mounted || (hasToken && isLoading)) {
    return (
      <div className="flex min-h-svh items-center justify-center">
        <Loader2 className="size-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!hasToken || !isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
