import { useEffect, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { supabase } from '@/lib/supabase'

type GalleryRow = {
  id: string
  title: string
  description: string | null
  storage_path: string
  is_published: boolean
  sort_order: number
}

function publicUrl(path: string) {
  // Bucket is named 'gallery' (you created it earlier)
  const { data } = supabase.storage.from('gallery').getPublicUrl(path)
  return data.publicUrl
}

export default function Gallery() {
  const [images, setImages] = useState<GalleryRow[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      const { data } = await supabase
        .from('gallery_images')
        .select('id,title,description,storage_path,is_published,sort_order')
        .eq('is_published', true)
        .order('sort_order', { ascending: true })

      if (cancelled) return
      setImages((data as any) || [])
      setLoading(false)
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl font-bold mb-4">Gallery</h1>
          <p className="text-xl text-muted-foreground">
            Moments from our services and gatherings.
          </p>
        </div>

        {loading && (
          <Card>
            <CardContent className="p-6">Loading gallery…</CardContent>
          </Card>
        )}

        {!loading && images.length === 0 && (
          <Card>
            <CardContent className="p-6">
              No images yet. Admins can upload in <b>/admin</b> → <b>Gallery</b>.
            </CardContent>
          </Card>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img) => (
            <Card key={img.id} className="overflow-hidden">
              <div className="aspect-[4/3] bg-muted">
                <img
                  src={publicUrl(img.storage_path)}
                  alt={img.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold">{img.title}</h3>
                {img.description && (
                  <p className="text-sm text-muted-foreground mt-1">{img.description}</p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
