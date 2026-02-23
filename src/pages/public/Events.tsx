import { Calendar, Clock, MapPin } from 'lucide-react';

// Static events data
const events = [
  {
    id: '1',
    title: 'Sunday Service',
    description: 'Join us for powerful worship, prayer, and the Word of God.',
    event_date: 'Every Sunday',
    event_time: '10:00 AM',
    location: 'Church Sanctuary',
    image_url: null,
    is_published: true,
  },
  {
    id: '2',
    title: 'Midweek Bible Study',
    description: 'Deep dive into Scripture with our community Bible study groups.',
    event_date: 'Every Wednesday',
    event_time: '6:30 PM',
    location: 'Fellowship Hall',
    image_url: null,
    is_published: true,
  },
  {
    id: '3',
    title: 'Prayer Meeting',
    description: 'A night dedicated to prayer, worship, and seeking God\'s presence.',
    event_date: 'Every Friday',
    event_time: '7:00 PM',
    location: 'Prayer Room',
    image_url: null,
    is_published: true,
  },
];

export default function Events() {
  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Upcoming Events</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join us for these special gatherings and activities.
          </p>
        </div>
      </section>

      {/* Events List */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {events.map((event) => (
              <div
                key={event.id}
                className="bg-card border rounded-xl overflow-hidden hover:shadow-lg transition-shadow flex flex-col md:flex-row"
              >
                {/* Image */}
                <div className="md:w-2/5 h-48 md:h-auto bg-muted flex items-center justify-center">
                  {event.image_url ? (
                    <img
                      src={event.image_url}
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Calendar className="h-16 w-16 text-muted-foreground/40" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 p-6">
                  <h3 className="text-xl font-bold mb-3">{event.title}</h3>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4 text-primary" />
                      {event.event_date}
                    </div>
                    {event.event_time && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4 text-primary" />
                        {event.event_time}
                      </div>
                    )}
                    {event.location && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4 text-primary" />
                        {event.location}
                      </div>
                    )}
                  </div>

                  {event.description && (
                    <p className="text-muted-foreground text-sm line-clamp-3">
                      {event.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Regular Services */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Regular Services</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-card border rounded-xl p-6 text-center">
              <Calendar className="h-10 w-10 mx-auto text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2">Sunday Service</h3>
              <p className="text-muted-foreground text-sm">
                Every Sunday<br />
                Join us for worship and the Word
              </p>
            </div>

            <div className="bg-card border rounded-xl p-6 text-center">
              <Calendar className="h-10 w-10 mx-auto text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2">Midweek Service</h3>
              <p className="text-muted-foreground text-sm">
                Wednesday evenings<br />
                Bible study and prayer
              </p>
            </div>

            <div className="bg-card border rounded-xl p-6 text-center">
              <Calendar className="h-10 w-10 mx-auto text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2">Prayer Meeting</h3>
              <p className="text-muted-foreground text-sm">
                Friday evenings<br />
                Corporate prayer and intercession
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
