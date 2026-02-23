import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Settings,
  Users,
  Calendar,
  Megaphone,
  Image,
  Heart,
  Youtube,
  LogOut,
  LayoutDashboard,
  Building,
} from 'lucide-react';
import { toast } from 'sonner';

const adminModules = [
  {
    title: 'Site Settings',
    description: 'Manage church name, contact info, social links, and giving details',
    icon: Settings,
    href: '/admin/settings',
    color: 'bg-blue-500',
  },
  {
    title: 'Departments',
    description: 'Add, edit, and manage church departments',
    icon: Building,
    href: '/admin/departments',
    color: 'bg-green-500',
  },
  {
    title: 'Leadership',
    description: 'Manage church leadership and their information',
    icon: Users,
    href: '/admin/leadership',
    color: 'bg-purple-500',
  },
  {
    title: 'Events',
    description: 'Create and manage upcoming events',
    icon: Calendar,
    href: '/admin/events',
    color: 'bg-orange-500',
  },
  {
    title: 'Announcements',
    description: 'Post and manage church announcements',
    icon: Megaphone,
    href: '/admin/announcements',
    color: 'bg-red-500',
  },
  {
    title: 'Gallery',
    description: 'Upload and manage gallery images',
    icon: Image,
    href: '/admin/gallery',
    color: 'bg-pink-500',
  },
  {
    title: 'YouTube Playlists',
    description: 'Manage sermon and testimony playlists',
    icon: Youtube,
    href: '/admin/youtube',
    color: 'bg-red-600',
  },
  {
    title: 'Prayer Requests',
    description: 'View and manage prayer requests',
    icon: Heart,
    href: '/admin/prayer-requests',
    color: 'bg-rose-500',
  },
];

export default function AdminDashboard() {
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
    toast.success('Signed out successfully');
  };

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="bg-background border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <LayoutDashboard className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-bold">Admin Dashboard</h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground hidden sm:inline">
                {user?.email}
              </span>
              <Button variant="outline" size="sm" onClick={handleSignOut}>
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2">Welcome, Admin</h2>
          <p className="text-muted-foreground">
            Manage your church website content from this dashboard.
          </p>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {adminModules.map((module) => (
            <Link key={module.title} to={module.href}>
              <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div
                    className={`w-12 h-12 ${module.color} rounded-lg flex items-center justify-center mb-4`}
                  >
                    <module.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-lg">{module.title}</CardTitle>
                  <CardDescription>{module.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>

        {/* Quick Links */}
        <div className="mt-12">
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <div className="flex flex-wrap gap-3">
            <a href="/" target="_blank" rel="noopener noreferrer">
              <Button variant="outline">View Website</Button>
            </a>
            <a href="/prayer-request" target="_blank" rel="noopener noreferrer">
              <Button variant="outline">Prayer Request Form</Button>
            </a>
            <a href="/give" target="_blank" rel="noopener noreferrer">
              <Button variant="outline">Giving Page</Button>
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
