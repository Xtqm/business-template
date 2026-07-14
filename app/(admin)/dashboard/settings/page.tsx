import { createClient } from '@/lib/supabase/server';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { updateBusinessSettings } from './actions';
import { themes } from '@/features/themes/theme-config';

export default async function SettingsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: roles } = await supabase
    .from('user_business_roles')
    .select('business_id, businesses(*)')
    .eq('user_id', user?.id || '');

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const business = roles?.[0]?.businesses as any;

  if (!business) {
    return <div>No business found.</div>;
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Settings</h2>
        <p className="text-muted-foreground">Manage your website configuration.</p>
      </div>

      <form action={updateBusinessSettings}>
        <input type="hidden" name="businessId" value={business.id as string} />
        
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
            <CardDescription>Update your business name and contact details.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Business Name</Label>
                <Input id="name" name="name" defaultValue={business.name} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="industry">Industry</Label>
                <Input id="industry" name="industry" defaultValue={business.industry} required />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="tagline">Tagline / Short Description</Label>
              <Input id="tagline" name="tagline" defaultValue={business.tagline || ''} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Public Email</Label>
                <Input id="email" name="email" type="email" defaultValue={business.email || ''} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Public Phone</Label>
                <Input id="phone" name="phone" type="tel" defaultValue={business.phone || ''} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Appearance</CardTitle>
            <CardDescription>Customize the look and feel of your website.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="theme_id">Theme</Label>
              <select 
                id="theme_id" 
                name="theme_id" 
                defaultValue={business.theme_id || 'modern-clean'}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
              >
                {Object.values(themes).map(theme => (
                  <option key={theme.id} value={theme.id}>{theme.name}</option>
                ))}
              </select>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="primary_color">Primary Color (Hex)</Label>
                <Input id="primary_color" name="primary_color" type="color" defaultValue={business.primary_color || '#1a56db'} className="h-10 px-2 py-1" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="accent_color">Accent Color (Hex)</Label>
                <Input id="accent_color" name="accent_color" type="color" defaultValue={business.accent_color || '#f59e0b'} className="h-10 px-2 py-1" />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit">Save Changes</Button>
        </div>
      </form>
    </div>
  );
}
