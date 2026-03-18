'use client';
import { useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useAuthStore } from '@/store';

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const { setUser, setLoading } = useAuthStore();

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(async ({ data: { user } }) => {
      if (user) {
        const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single();
        setUser(profile || { id: user.id, email: user.email!, name: user.email!.split('@')[0], role: 'user', created_at: user.created_at });
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        const { data: profile } = await supabase.from('profiles').select('*').eq('id', session.user.id).single();
        setUser(profile || { id: session.user.id, email: session.user.email!, name: session.user.email!.split('@')[0], role: 'user', created_at: session.user.created_at });
      } else {
        setUser(null);
      }
    });
    return () => subscription.unsubscribe();
  }, [setUser, setLoading]);

  return <>{children}</>;
}
