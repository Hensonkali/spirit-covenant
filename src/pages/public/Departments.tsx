import { Users, User, Mail } from 'lucide-react';

// Static departments data as requested
const departments = [
  {
    id: '1',
    name: 'Intercession',
    description: 'Dedicated to prayer and spiritual warfare for the church and community.',
    leader_name: '',
    contact: '',
    is_published: true,
  },
  {
    id: '2',
    name: 'Media',
    description: 'Handles audio, visual, and technical aspects of our services and online presence.',
    leader_name: '',
    contact: '',
    is_published: true,
  },
  {
    id: '3',
    name: 'Youth',
    description: 'Empowering young people to grow in faith and serve God passionately.',
    leader_name: '',
    contact: '',
    is_published: true,
  },
  {
    id: '4',
    name: 'Women',
    description: 'A community of women supporting each other in faith, family, and fellowship.',
    leader_name: '',
    contact: '',
    is_published: true,
  },
  {
    id: '5',
    name: 'Men',
    description: 'Building godly men through discipleship, accountability, and brotherhood.',
    leader_name: '',
    contact: '',
    is_published: true,
  },
  {
    id: '6',
    name: 'Sunday School',
    description: 'Teaching children the foundations of faith in an engaging and fun environment.',
    leader_name: '',
    contact: '',
    is_published: true,
  },
  {
    id: '7',
    name: 'Praise & Worship',
    description: 'Leading the congregation in worship and creating an atmosphere of praise.',
    leader_name: '',
    contact: '',
    is_published: true,
  },
];

export default function Departments() {
  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Departments</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the various ministries and departments that make our church family thrive.
          </p>
        </div>
      </section>

      {/* Departments Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept) => (
              <div
                key={dept.id}
                className="bg-card border rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Users className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">{dept.name}</h3>
                {dept.description && (
                  <p className="text-muted-foreground mb-4">{dept.description}</p>
                )}
                
                {(dept.leader_name || dept.contact) && (
                  <div className="border-t pt-4 mt-4 space-y-2">
                    {dept.leader_name && (
                      <div className="flex items-center gap-2 text-sm">
                        <User className="h-4 w-4 text-primary" />
                        <span className="text-muted-foreground">Leader: {dept.leader_name}</span>
                      </div>
                    )}
                    {dept.contact && (
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="h-4 w-4 text-primary" />
                        <a 
                          href={`mailto:${dept.contact}`}
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          {dept.contact}
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Get Involved */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Get Involved</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            We believe everyone has a unique gift to contribute to the body of Christ. 
            Find a department where you can serve and grow.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground px-6 py-3 text-base font-medium hover:bg-primary/90 transition-colors"
          >
            Contact Us to Serve
          </a>
        </div>
      </section>
    </div>
  );
}
