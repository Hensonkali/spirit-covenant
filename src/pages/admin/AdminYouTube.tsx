import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { YouTubePlaylist } from '@/types';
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
import { Loader2, Plus, Edit, Trash2, ArrowLeft, Youtube, Eye, EyeOff, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Switch } from '@/components/ui/switch';

// Default playlists based on user's specification
const defaultPlaylists = [
  {
    name: 'FULL SUNDAY SERVICE',
    playlist_id: 'PLgkf5TkkJS3oCuPcoMtJnuiBvXIRXearR',
    description: 'Full service videos (entire service recordings)',
  },
  {
    name: 'SUNDAY SERMONS',
    playlist_id: 'PLgkf5TkkJS3oZuIdKh7Gbbvsocz-zgbID',
    description: 'Sermons only (preaching)',
  },
  {
    name: 'TESTIMONIES',
    playlist_id: 'PLgkf5TkkJS3qaCw4PJ7eJoqoqousooFnh',
    description: 'Testimony videos',
  },
  {
    name: 'PROPHECY AND DELIVERANCE',
    playlist_id: 'PLgkf5TkkJS3reQVCuT-evrLaS9suYWE3S',
    description: 'Deliverance / prophecy-related videos',
  },
  {
    name: 'MOMENTS',
    playlist_id: 'PLgkf5TkkJS3o3oiNNiC5fjGrFjliqOd2m',
    description: 'Short highlight clips / moments',
  },
];

export default function AdminYouTube() {
  const [playlists, setPlaylists] = useState<YouTubePlaylist[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPlaylist, setEditingPlaylist] = useState<YouTubePlaylist | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    playlist_id: '',
    description: '',
    is_active: true,
  });

  useEffect(() => {
    fetchPlaylists();
  }, []);

  const fetchPlaylists = async () => {
    try {
      const { data, error } = await supabase
        .from('youtube_playlists')
        .select('*')
        .order('sort_order', { ascending: true });

      if (error) throw error;
      setPlaylists(data || []);
    } catch (error) {
      console.error('Error fetching playlists:', error);
      toast.error('Failed to load playlists');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      if (editingPlaylist) {
        const { error } = await supabase
          .from('youtube_playlists')
          .update({
            ...formData,
            updated_at: new Date().toISOString(),
          })
          .eq('id', editingPlaylist.id);

        if (error) throw error;
        toast.success('Playlist updated successfully');
      } else {
        const { error } = await supabase.from('youtube_playlists').insert({
          ...formData,
          sort_order: playlists.length,
        });

        if (error) throw error;
        toast.success('Playlist added successfully');
      }

      setIsDialogOpen(false);
      setEditingPlaylist(null);
      setFormData({
        name: '',
        playlist_id: '',
        description: '',
        is_active: true,
      });
      fetchPlaylists();
    } catch (error) {
      console.error('Error saving playlist:', error);
      toast.error('Failed to save playlist');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this playlist?')) return;

    try {
      const { error } = await supabase.from('youtube_playlists').delete().eq('id', id);
      if (error) throw error;
      toast.success('Playlist deleted successfully');
      fetchPlaylists();
    } catch (error) {
      console.error('Error deleting playlist:', error);
      toast.error('Failed to delete playlist');
    }
  };

  const openEditDialog = (playlist: YouTubePlaylist) => {
    setEditingPlaylist(playlist);
    setFormData({
      name: playlist.name,
      playlist_id: playlist.playlist_id,
      description: playlist.description,
      is_active: playlist.is_active,
    });
    setIsDialogOpen(true);
  };

  const openCreateDialog = () => {
    setEditingPlaylist(null);
    setFormData({
      name: '',
      playlist_id: '',
      description: '',
      is_active: true,
    });
    setIsDialogOpen(true);
  };

  const addDefaultPlaylists = async () => {
    try {
      for (let i = 0; i < defaultPlaylists.length; i++) {
        const playlist = defaultPlaylists[i];
        await supabase.from('youtube_playlists').insert({
          ...playlist,
          is_active: true,
          sort_order: i,
        });
      }
      toast.success('Default playlists added');
      fetchPlaylists();
    } catch (error) {
      console.error('Error adding default playlists:', error);
      toast.error('Failed to add default playlists');
    }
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
                <Youtube className="h-6 w-6 text-red-600" />
                <h1 className="text-xl font-bold">YouTube Playlists</h1>
              </div>
            </div>
            <div className="flex gap-2">
              {playlists.length === 0 && (
                <Button variant="outline" onClick={addDefaultPlaylists}>
                  Add Default Playlists
                </Button>
              )}
              <Button onClick={openCreateDialog}>
                <Plus className="h-4 w-4 mr-2" />
                Add Playlist
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {playlists.length === 0 ? (
          <div className="text-center py-20">
            <Youtube className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No playlists yet</h3>
            <p className="text-muted-foreground mb-4">
              Add your YouTube playlists to display on the sermons page.
            </p>
            <div className="flex justify-center gap-3">
              <Button variant="outline" onClick={addDefaultPlaylists}>
                Add Default Playlists
              </Button>
              <Button onClick={openCreateDialog}>
                <Plus className="h-4 w-4 mr-2" />
                Add Custom Playlist
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {playlists.map((playlist) => (
              <Card key={playlist.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{playlist.name}</CardTitle>
                      <div className="flex items-center gap-2 mt-1">
                        {playlist.is_active ? (
                          <span className="flex items-center gap-1 text-xs text-green-600">
                            <Eye className="h-3 w-3" /> Active
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-xs text-amber-600">
                            <EyeOff className="h-3 w-3" /> Hidden
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => openEditDialog(playlist)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(playlist.id)}
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {playlist.description && (
                    <p className="text-sm text-muted-foreground mb-3">
                      {playlist.description}
                    </p>
                  )}
                  <div className="flex items-center gap-2">
                    <code className="text-xs bg-muted px-2 py-1 rounded flex-1 truncate">
                      {playlist.playlist_id}
                    </code>
                    <a
                      href={`https://www.youtube.com/playlist?list=${playlist.playlist_id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="ghost" size="icon">
                        <Play className="h-4 w-4" />
                      </Button>
                    </a>
                  </div>
                </CardContent>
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
              {editingPlaylist ? 'Edit Playlist' : 'Add Playlist'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Name *</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Playlist name"
              />
            </div>
            <div className="space-y-2">
              <Label>YouTube Playlist ID *</Label>
              <Input
                value={formData.playlist_id}
                onChange={(e) => setFormData({ ...formData, playlist_id: e.target.value })}
                placeholder="PLgkf5TkkJS3..."
              />
              <p className="text-xs text-muted-foreground">
                The playlist ID from YouTube (found in the URL after list=)
              </p>
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Playlist description"
                rows={2}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label>Active</Label>
              <Switch
                checked={formData.is_active}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, is_active: checked })
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={!formData.name.trim() || !formData.playlist_id.trim()}>
              {editingPlaylist ? 'Update' : 'Create'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
