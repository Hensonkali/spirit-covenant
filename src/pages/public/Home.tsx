import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Play, Heart, ChevronRight, Calendar, Users, BookOpen } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/hero-bg.jpg"
            alt="Church worship"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/40" />
        </div>

        {/* Hero Content */}
        <div className="container mx-auto px-4 relative z-10 py-20">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-foreground">
              Leave <span className="text-primary">strengthened</span>,{' '}
              <span className="text-primary">renewed</span>, and{' '}
              <span className="text-primary">equipped</span>.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl">
              A Spirit-led church family focused on Christ, rooted in Scripture, 
              and committed to prophetic ministry, deliverance, discipleship, and revival.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/sermons">
                <Button size="lg" className="bg-primary hover:bg-primary/90 gap-2">
                  <Play className="h-5 w-5" />
                  Watch Sermons
                </Button>
              </Link>
              <Link to="/prayer-request">
                <Button size="lg" variant="outline" className="gap-2">
                  <Heart className="h-5 w-5" />
                  Prayer Request
                </Button>
              </Link>
              <Link to="/give">
                <Button size="lg" variant="secondary" className="gap-2 bg-amber-500 hover:bg-amber-600 text-white">
                  Give
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Verse Card - Positioned to not overlap logo */}
        <div className="absolute bottom-8 right-4 md:right-8 lg:right-16 z-10 max-w-xs">
          <div className="bg-card/90 backdrop-blur-sm border rounded-lg p-4 shadow-lg">
            <p className="text-sm italic text-muted-foreground">
              "For where two or three gather in my name, there am I with them."
            </p>
            <p className="text-xs font-medium mt-2 text-primary">— Matthew 18:20</p>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Welcome to Our Church Family</h2>
            <p className="text-muted-foreground text-lg">
              We are a community of believers passionate about experiencing God's presence 
              and sharing His love with the world.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-card border rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Rooted in Scripture</h3>
              <p className="text-muted-foreground">
                Our teachings are firmly based on the Word of God, bringing truth and revelation to every service.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-card border rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Spirit-Led Community</h3>
              <p className="text-muted-foreground">
                We gather to worship, pray, and grow together as a family united in Christ.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-card border rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Join Us This Sunday</h3>
              <p className="text-muted-foreground">
                Experience powerful worship and life-changing messages every Sunday.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events Preview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">Upcoming Events</h2>
              <p className="text-muted-foreground">Join us for these special gatherings</p>
            </div>
            <Link to="/events" className="hidden md:flex items-center gap-1 text-primary hover:underline">
              View All Events
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Event 1 */}
            <div className="bg-card border rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
              <div className="bg-primary/10 h-48 flex items-center justify-center">
                <Calendar className="h-16 w-16 text-primary/40" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-sm text-primary mb-2">
                  <Calendar className="h-4 w-4" />
                  Every Sunday
                </div>
                <h3 className="text-xl font-semibold mb-2">Sunday Service</h3>
                <p className="text-muted-foreground mb-4">
                  Join us for powerful worship, prayer, and the Word of God.
                </p>
                <Link to="/events">
                  <Button variant="outline" className="w-full">Learn More</Button>
                </Link>
              </div>
            </div>

            {/* Event 2 */}
            <div className="bg-card border rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
              <div className="bg-primary/10 h-48 flex items-center justify-center">
                <Users className="h-16 w-16 text-primary/40" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-sm text-primary mb-2">
                  <Calendar className="h-4 w-4" />
                  Weekly
                </div>
                <h3 className="text-xl font-semibold mb-2">Bible Study</h3>
                <p className="text-muted-foreground mb-4">
                  Deep dive into Scripture with our community Bible study groups.
                </p>
                <Link to="/events">
                  <Button variant="outline" className="w-full">Learn More</Button>
                </Link>
              </div>
            </div>

            {/* Event 3 */}
            <div className="bg-card border rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
              <div className="bg-primary/10 h-48 flex items-center justify-center">
                <Heart className="h-16 w-16 text-primary/40" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-sm text-primary mb-2">
                  <Calendar className="h-4 w-4" />
                  Monthly
                </div>
                <h3 className="text-xl font-semibold mb-2">Prayer Night</h3>
                <p className="text-muted-foreground mb-4">
                  A night dedicated to prayer, worship, and seeking God's presence.
                </p>
                <Link to="/events">
                  <Button variant="outline" className="w-full">Learn More</Button>
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link to="/events">
              <Button variant="outline">View All Events</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Visit?</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            We'd love to welcome you to our church family. Come experience the presence of God 
            and connect with our community.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <Button size="lg" variant="secondary" className="gap-2">
                Get Directions
              </Button>
            </Link>
            <Link to="/about">
              <Button size="lg" variant="outline" className="border-white/30 hover:bg-white/10 gap-2">
                Learn More About Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
