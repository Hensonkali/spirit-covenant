import { Megaphone, Pin } from 'lucide-react';

// Static announcements data
const announcements = [
  {
    id: '1',
    title: 'Welcome to Spirit Covenant International Ministry',
    content: 'We are excited to welcome you to our church family. Join us every Sunday for powerful worship and life-changing messages.',
    is_pinned: true,
    is_published: true,
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Midweek Bible Study',
    content: 'Join us every Wednesday at 6:30 PM for our midweek Bible study. Come grow in the Word with us!',
    is_pinned: false,
    is_published: true,
    created_at: new Date().toISOString(),
  },
];

export default function Announcements() {
  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return dateString;
    }
  };

  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Announcements</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Stay updated with the latest news and information from our church family.
          </p>
        </div>
      </section>

      {/* Announcements List */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="space-y-6">
            {announcements.map((announcement) => (
              <div
                key={announcement.id}
                className={`bg-card border rounded-xl p-6 ${
                  announcement.is_pinned ? 'border-primary/50 bg-primary/5' : ''
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                    announcement.is_pinned ? 'bg-primary/20' : 'bg-muted'
                  }`}>
                    {announcement.is_pinned ? (
                      <Pin className="h-5 w-5 text-primary" />
                    ) : (
                      <Megaphone className="h-5 w-5 text-muted-foreground" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-semibold">{announcement.title}</h3>
                      {announcement.is_pinned && (
                        <span className="px-2 py-0.5 text-xs font-medium bg-primary text-primary-foreground rounded-full">
                          Pinned
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      Posted on {formatDate(announcement.created_at)}
                    </p>
                    <p className="text-muted-foreground whitespace-pre-wrap">
                      {announcement.content}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
