import { Play, ExternalLink, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Testimonies() {
  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Testimonies</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powerful stories of God's faithfulness in the lives of our church family.
          </p>
        </div>
      </section>

      {/* Featured Testimony Video */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-card border rounded-xl overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center relative">
                <Play className="h-20 w-20 text-primary/40" />
              </div>
              <div className="p-8">
                <h2 className="text-2xl font-bold mb-2">TESTIMONIES Playlist</h2>
                <p className="text-muted-foreground mb-6">
                  Watch powerful testimonies from our church family on our YouTube channel.
                </p>
                <a
                  href="https://www.youtube.com/playlist?list=PLgkf5TkkJS3qaCw4PJ7eJoqoqousooFnh"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button size="lg" className="gap-2">
                    <Play className="h-5 w-5" />
                    Watch Testimonies
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Share Your Testimony */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Heart className="h-12 w-12 mx-auto text-primary mb-6" />
            <h2 className="text-3xl font-bold mb-4">Share Your Testimony</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Has God done something amazing in your life? We'd love to hear about it! 
              Your testimony could encourage and inspire others in their faith journey.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground px-6 py-3 text-base font-medium hover:bg-primary/90 transition-colors"
              >
                Share Your Story
              </a>
              <a
                href="https://youtube.com/@spirit_covenant"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-md border border-input bg-background px-6 py-3 text-base font-medium hover:bg-accent transition-colors gap-2"
              >
                <ExternalLink className="h-4 w-4" />
                Watch on YouTube
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Bible Verse */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <blockquote className="text-2xl md:text-3xl font-serif italic text-muted-foreground mb-4">
              "And they overcame him by the blood of the Lamb, and by the word of their testimony."
            </blockquote>
            <cite className="text-primary font-medium">— Revelation 12:11</cite>
          </div>
        </div>
      </section>
    </div>
  );
}
