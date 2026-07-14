import { redirect } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { LayoutDashboard, Settings, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { signOut } from './actions';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  return (
    <div className="flex min-h-screen bg-muted/30">
      <aside className="w-64 border-r bg-card flex flex-col">
        <div className="h-16 flex items-center px-6 border-b font-bold text-xl">
          LocalBase Admin
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground transition-colors">
            <LayoutDashboard size={20} />
            Overview
          </Link>
          <Link href="/dashboard/settings" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground transition-colors">
            <Settings size={20} />
            Settings
          </Link>
        </nav>
        <div className="p-4 border-t">
          <form action={signOut}>
            <Button variant="ghost" className="w-full justify-start text-muted-foreground" type="submit">
              <LogOut size={20} className="mr-3" />
              Sign Out
            </Button>
          </form>
        </div>
      </aside>

      <main className="flex-1 flex flex-col">
        <header className="h-16 border-b bg-card flex items-center px-8 justify-between">
          <h1 className="font-semibold text-lg">Dashboard</h1>
          <div className="text-sm text-muted-foreground">{user.email}</div>
        </header>
        <div className="p-8 flex-1 overflow-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
