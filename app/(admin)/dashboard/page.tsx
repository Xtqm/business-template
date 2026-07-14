import { createClient } from '@/lib/supabase/server';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, FileText, CheckCircle } from 'lucide-react';

export default async function DashboardOverview() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: roles } = await supabase
    .from('user_business_roles')
    .select('business_id, businesses(*)')
    .eq('user_id', user?.id || '');

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const business = roles?.[0]?.businesses as any;

  if (!business) {
    return (
      <div className="p-6 bg-card rounded-lg shadow-sm border border-border">
        <h2 className="text-xl font-semibold mb-2">No Business Found</h2>
        <p className="text-muted-foreground">You don&apos;t have access to any businesses yet.</p>
      </div>
    );
  }

  const [leadsReq, servicesReq, testimonialsReq] = await Promise.all([
    supabase.from('leads').select('id', { count: 'exact', head: true }).eq('business_id', business.id as string),
    supabase.from('services').select('id', { count: 'exact', head: true }).eq('business_id', business.id as string),
    supabase.from('testimonials').select('id', { count: 'exact', head: true }).eq('business_id', business.id as string),
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Overview</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Leads</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{leadsReq.count || 0}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Services</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{servicesReq.count || 0}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Testimonials</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{testimonialsReq.count || 0}</div>
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Welcome to LocalBase</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            You are currently managing <strong>{business.name}</strong>.
            Use the sidebar to navigate to your settings to customize your site.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
