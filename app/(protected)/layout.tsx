import type { ReactNode } from 'react';
import { AuthGuard } from '@/features/auth/ui/auth-guard';
import { Header } from '@/widgets/header/header';

export default function ProtectedLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <AuthGuard>
      <div className="min-h-svh">
        <Header />
        <main className="w-full px-6 py-8">{children}</main>
      </div>
    </AuthGuard>
  );
}
