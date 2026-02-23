import { User } from 'lucide-react';

// Static leadership data
const leaders = [
  {
    id: '1',
    name: 'Leadership Team',
    role: 'Coming Soon',
    bio: 'Our leadership information will be updated soon.',
    image_url: null,
    is_published: true,
  },
];

export default function LeadershipPage() {
  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Leadership</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Meet the dedicated leaders who serve our church family with passion and commitment.
          </p>
        </div>
      </section>

      {/* Leadership Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {leaders.map((leader) => (
              <div
                key={leader.id}
                className="bg-card border rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
              >
                {/* Image */}
                <div className="aspect-square bg-muted flex items-center justify-center">
                  {leader.image_url ? (
                    <img
                      src={leader.image_url}
                      alt={leader.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-muted-foreground">
                      <User className="h-20 w-20 mb-2" />
                      <span className="text-sm">Photo coming soon</span>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1">{leader.name}</h3>
                  <p className="text-primary font-medium mb-3">{leader.role}</p>
                  {leader.bio && (
                    <p className="text-muted-foreground text-sm">{leader.bio}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Serve With Us */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Want to Serve?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            We believe everyone has a unique gift to contribute to the body of Christ. 
            Join one of our departments and use your talents to serve God and His people.
          </p>
          <a
            href="/departments"
            className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground px-6 py-3 text-base font-medium hover:bg-primary/90 transition-colors"
          >
            View Our Departments
          </a>
        </div>
      </section>
    </div>
  );
}
