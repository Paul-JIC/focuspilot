'use client';

import { useEffect } from 'react';
import { createClient } from '@/app/lib/supabase/client';
import { useSupabaseStore } from '@/app/store/supabase-store';

export function SupabaseProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const supabase = createClient();
    const { loadUserData, setUser } = useSupabaseStore.getState();

    // Load initial user data
    loadUserData();

    // Subscribe to auth state changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      const store = useSupabaseStore.getState();

      if (event === 'SIGNED_IN' && session) {
        store.setUser(session.user);
        await store.loadUserData();
      } else if (event === 'SIGNED_OUT') {
        store.setUser(null);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Empty dependency array - only run once on mount

  return <>{children}</>;
}
