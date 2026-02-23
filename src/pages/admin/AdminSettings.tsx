import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { SiteSettings } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Save, ArrowLeft, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';

const defaultSettings: Partial<SiteSettings> = {
  church_name: 'Spirit Covenant International Ministry',
  contact_whatsapp: '078 662 5178',
  contact_call: '068 133 9153',
  email: 'spiritcovenantim@gmail.com',
  facebook_url: '',
  tiktok_url: '',
  youtube_channel_url: 'https://youtube.com/@spirit_covenant',
  location_url: 'https://maps.app.goo.gl/MHTSeR3pKZM5hwYa6?g_st=ic',
  giving_bank_name: '',
  giving_account_number: '',
  giving_account_name: '',
  giving_branch_code: '',
  giving_instructions: '',
  hero_title: 'Leave strengthened, renewed, and equipped.',
  hero_subtitle: 'A Spirit-led church family focused on Christ, rooted in Scripture, and committed to prophetic ministry, deliverance, discipleship, and revival.',
};

export default function AdminSettings() {
  const [settings, setSettings] = useState<Partial<SiteSettings>>(defaultSettings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const { data, error } = await supabase
        .from('site_settings')
        .select('*')
        .limit(1)
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      
      if (data) {
        setSettings(data);
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
      toast.error('Failed to load settings');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const { error } = await supabase
        .from('site_settings')
        .upsert({
          ...settings,
          id: settings.id || '1',
          updated_at: new Date().toISOString(),
        });

      if (error) throw error;
      toast.success('Settings saved successfully');
    } catch (error) {
      console.error('Error saving settings:', error);
      toast.error('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (field: keyof SiteSettings, value: string) => {
    setSettings((prev) => ({ ...prev, [field]: value }));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="bg-background border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link to="/admin/dashboard">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <Settings className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-bold">Site Settings</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Church Info */}
          <Card>
            <CardHeader>
              <CardTitle>Church Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Church Name</Label>
                <Input
                  value={settings.church_name || ''}
                  onChange={(e) => handleChange('church_name', e.target.value)}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>WhatsApp Number</Label>
                  <Input
                    value={settings.contact_whatsapp || ''}
                    onChange={(e) => handleChange('contact_whatsapp', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Call Number</Label>
                  <Input
                    value={settings.contact_call || ''}
                    onChange={(e) => handleChange('contact_call', e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Email Address</Label>
                <Input
                  type="email"
                  value={settings.email || ''}
                  onChange={(e) => handleChange('email', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Google Maps Location URL</Label>
                <Input
                  value={settings.location_url || ''}
                  onChange={(e) => handleChange('location_url', e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Social Links */}
          <Card>
            <CardHeader>
              <CardTitle>Social Media Links</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>YouTube Channel URL</Label>
                <Input
                  value={settings.youtube_channel_url || ''}
                  onChange={(e) => handleChange('youtube_channel_url', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Facebook URL</Label>
                <Input
                  value={settings.facebook_url || ''}
                  onChange={(e) => handleChange('facebook_url', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>TikTok URL</Label>
                <Input
                  value={settings.tiktok_url || ''}
                  onChange={(e) => handleChange('tiktok_url', e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Hero Content */}
          <Card>
            <CardHeader>
              <CardTitle>Homepage Hero</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Hero Title</Label>
                <Input
                  value={settings.hero_title || ''}
                  onChange={(e) => handleChange('hero_title', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Hero Subtitle</Label>
                <Textarea
                  value={settings.hero_subtitle || ''}
                  onChange={(e) => handleChange('hero_subtitle', e.target.value)}
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Giving Details */}
          <Card>
            <CardHeader>
              <CardTitle>Giving / Banking Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Bank Name</Label>
                <Input
                  value={settings.giving_bank_name || ''}
                  onChange={(e) => handleChange('giving_bank_name', e.target.value)}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Account Number</Label>
                  <Input
                    value={settings.giving_account_number || ''}
                    onChange={(e) => handleChange('giving_account_number', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Branch Code</Label>
                  <Input
                    value={settings.giving_branch_code || ''}
                    onChange={(e) => handleChange('giving_branch_code', e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Account Name</Label>
                <Input
                  value={settings.giving_account_name || ''}
                  onChange={(e) => handleChange('giving_account_name', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Giving Instructions</Label>
                <Textarea
                  value={settings.giving_instructions || ''}
                  onChange={(e) => handleChange('giving_instructions', e.target.value)}
                  rows={3}
                  placeholder="Any additional instructions for giving..."
                />
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end">
            <Button onClick={handleSave} disabled={saving} size="lg">
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Save Settings
                </>
              )}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
