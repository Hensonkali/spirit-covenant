import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { Leadership } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Loader2, Plus, Edit, Trash2, ArrowLeft, Users, Eye, EyeOff, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Switch } from '@/components/ui/switch';

export default function AdminLeadership() {
  const [leaders, setLeaders] = useState<Leadership[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingLeader, setEditingLeader] = useState<Leadership | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    bio: '',
    image_url: '',
    is_published: true,
  });

  useEffect(() => {
    fetchLeaders();
  }, []);

  const fetchLeaders = async () => {
    try {
      const { data, error } = await supabase
        .from('leadership')
        .select('*')
        .order('sort_order', { ascending: true });

      if (error) throw error;
      setLeaders(data || []);
    } catch (error) {
      console.error('Error fetching leadership:', error);
      toast.error('Failed to load leadership');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      if (editingLeader) {
        const { error } = await supabase
          .from('leadership')
          .update({
            ...formData,
            updated_at: new Date().toISOString(),
          })
          .eq('id', editingLeader.id);

        if (error) throw error;
        toast.success('Leader updated successfully');
      } else {
        const { error } = await supabase.from('leadership').insert({
          ...formData,
          sort_order: leaders.length,
        });

        if (error) throw error;
        toast.success('Leader added successfully');
      }

      setIsDialogOpen(false);
      setEditingLeader(null);
      setFormData({
        name: '',
        role: '',
        bio: '',
        image_url: '',
        is_published: true,
      });
      fetchLeaders();
    } catch (error) {
      console.error('Error saving leader:', error);
      toast.error('Failed to save leader');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to remove this leader?')) return;

    try {
      const { error } = await supabase.from('leadership').delete().eq('id', id);
      if (error) throw error;
      toast.success('Leader removed successfully');
      fetchLeaders();
    } catch (error) {
      console.error('Error deleting leader:', error);
      toast.error('Failed to remove leader');
    }
  };

  const openEditDialog = (leader: Leadership) => {
    setEditingLeader(leader);
    setFormData({
      name: leader.name,
      role: leader.role,
      bio: leader.bio,
      image_url: leader.image_url || '',
      is_published: leader.is_published,
    });
    setIsDialogOpen(true);
  };

  const openCreateDialog = () => {
    setEditingLeader(null);
    setFormData({
      name: '',
      role: '',
      bio: '',
      image_url: '',
      is_published: true,
    });
    setIsDialogOpen(true);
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
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/admin/dashboard">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>
              <div className="flex items-center gap-3">
                <Users className="h-6 w-6 text-primary" />
                <h1 className="text-xl font-bold">Leadership</h1>
              </div>
            </div>
            <Button onClick={openCreateDialog}>
              <Plus className="h-4 w-4 mr-2" />
              Add Leader
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {leaders.length === 0 ? (
          <div className="text-center py-20">
            <Users className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No leaders yet</h3>
            <p className="text-muted-foreground mb-4">
              Add your first leader to get started.
            </p>
            <Button onClick={openCreateDialog}>
              <Plus className="h-4 w-4 mr-2" />
              Add Leader
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {leaders.map((leader) => (
              <Card key={leader.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center overflow-hidden">
                        {leader.image_url ? (
                          <img
                            src={leader.image_url}
                            alt={leader.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <User className="h-6 w-6 text-muted-foreground" />
                        )}
                      </div>
                      <div>
                        <CardTitle className="text-lg">{leader.name}</CardTitle>
                        <p className="text-sm text-primary">{leader.role}</p>
                        <div className="flex items-center gap-2 mt-1">
                          {leader.is_published ? (
                            <span className="flex items-center gap-1 text-xs text-green-600">
                              <Eye className="h-3 w-3" /> Published
                            </span>
                          ) : (
                            <span className="flex items-center gap-1 text-xs text-amber-600">
                              <EyeOff className="h-3 w-3" /> Hidden
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => openEditDialog(leader)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(leader.id)}
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                {leader.bio && (
                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {leader.bio}
                    </p>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        )}
      </main>

      {/* Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editingLeader ? 'Edit Leader' : 'Add Leader'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Name *</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Leader's name"
              />
            </div>
            <div className="space-y-2">
              <Label>Role *</Label>
              <Input
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                placeholder="e.g., Senior Pastor, Prophet"
              />
            </div>
            <div className="space-y-2">
              <Label>Bio</Label>
              <Textarea
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                placeholder="Brief biography"
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label>Image URL</Label>
              <Input
                value={formData.image_url}
                onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                placeholder="https://example.com/image.jpg"
              />
            </div>
            <div className="flex items-center justify-between">
              <Label>Published</Label>
              <Switch
                checked={formData.is_published}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, is_published: checked })
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={!formData.name.trim() || !formData.role.trim()}>
              {editingLeader ? 'Update' : 'Create'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
