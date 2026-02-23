import { useEffect, useMemo, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { PlayCircle, ExternalLink } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { useSiteSettings } from '@/hooks/useSiteSettings'

type PlaylistRow = {
  id: string
  title: string
  playlist_id: string
  description: string | null
  sort_order: number
  is_published: boolean
}

function getThumb(playlistId: string) {
  // YouTube doesn't expose playlist thumb reliably without API key; this is a good default.
  return `https://i.ytimg.com/vi_webp/${playlistId}/hqdefault.webp`
}

export default function Sermons() {
  const { settings } = useSiteSettings()
  const [playlists, setPlaylists] = useState<PlaylistRow[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      const { data } = await supabase
        .from('youtube_playlists')
        .select('id,title,playlist_id,description,sort_order,is_published')
        .eq('is_published', true)
        .order('sort_order', { ascending: true })

      if (cancelled) return
      setPlaylists((data as any) || [])
      setLoading(false)
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  const channelUrl = settings?.youtube_channel_url || 'https://youtube.com/@spirit_covenant'

  const items = useMemo(() => {
    if (playlists.length) return playlists

    // Safe fallback if DB is empty
    return [
      {
        id: 'fallback1',
        title: 'Sunday Sermons',
        playlist_id: 'PLSUNDAY',
        description: 'Weekly Sunday messages',
        sort_order: 10,
        is_published: true,
      },
      {
        id: 'fallback2',
        title: 'Testimonies',
        playlist_id: 'PLTESTIMONIES',
        description: 'Lives changed by Jesus',
        sort_order: 20,
        is_published: true,
      },
    ] as PlaylistRow[]
  }, [playlists])

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl font-bold mb-4">Sermons & Videos</h1>
          <p className="text-xl text-muted-foreground mb-6">
            Watch our messages, testimonies and moments on YouTube.
          </p>

          <div className="flex items-center justify-center gap-3 flex-wrap">
            <Button asChild>
              <a href={channelUrl} target="_blank" rel="noopener noreferrer">
                Visit YouTube Channel <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading && (
            <Card>
              <CardContent className="p-6">Loading playlists…</CardContent>
            </Card>
          )}

          {!loading &&
            items.map((p) => (
              <Card key={p.id} className="overflow-hidden">
                <div className="relative aspect-video bg-muted">
                  <img
                    src={getThumb(p.playlist_id)}
                    alt={p.title}
                    className="w-full h-full object-cover opacity-70"
                    onError={(e) => {
                      ;(e.currentTarget as HTMLImageElement).style.display = 'none'
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <PlayCircle className="h-16 w-16 text-white/90" />
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
                  <p className="text-muted-foreground mb-4">
                    {p.description || 'Watch on YouTube.'}
                  </p>
                  <Button asChild className="w-full">
                    <a
                      href={`https://www.youtube.com/playlist?list=${p.playlist_id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Watch Playlist <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
        </div>

        <div className="mt-12 text-center text-sm text-muted-foreground">
          Tip: If you don't see playlists yet, open <b>/admin</b> → <b>YouTube</b> and add your playlist IDs.
        </div>
      </div>
    </div>
  )
}
