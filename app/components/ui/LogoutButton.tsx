'use client';

import { useRouter } from 'next/navigation';
import { createClient } from '@/app/lib/supabase/client';
import { Button } from './Button';
import { LogOut } from 'lucide-react';

export function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/login');
    router.refresh();
  };

  return (
    <Button variant="ghost" onClick={handleLogout} className="flex items-center gap-2" size="sm">
      <LogOut className="w-4 h-4" />
      Logout
    </Button>
  );
}
