import { Outlet, Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Menu, Moon, Sun, Phone, Mail, MapPin, Facebook, Youtube, MessageCircle } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { useSiteSettings } from '@/hooks/useSiteSettings'
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/leadership', label: 'Leadership' },
  { path: '/events', label: 'Events' },
  { path: '/announcements', label: 'Announcements' },
  { path: '/departments', label: 'Departments' },
  { path: '/gallery', label: 'Gallery' },
  { path: '/sermons', label: 'Sermons' },
  { path: '/testimonies', label: 'Testimonies' },
  { path: '/give', label: 'Give' },
];

export default function PublicLayout() {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { settings } = useSiteSettings();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Navigation */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-md shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo Area */}
            <Link to="/" className="flex items-center gap-3 group">
              {/* 3D Spinning Logo */}
              <div className="relative w-14 h-14 perspective-1000">
                <img
                  src="/assets/logo.jpg"
                  alt="Spirit Covenant Logo"
                  className="w-full h-full object-contain logo-3d-spin"
                />
              </div>
              {/* Church Name */}
              <div className="hidden sm:block">
                <h1 className="text-sm md:text-base font-bold tracking-wide text-foreground leading-tight">
                  <span className="inline-block">SPIRIT</span>{' '}
                  <span className="inline-block">COVENANT</span>{' '}
                  <span className="inline-block">INTERNATIONAL</span>{' '}
                  <span className="inline-block">MINISTRY</span>
                </h1>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    isActive(item.path)
                      ? 'bg-primary/10 text-primary'
                      : 'text-foreground/80 hover:text-foreground hover:bg-accent'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center gap-2">
              {/* Theme Toggle */}
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="rounded-full"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? (
                  <Moon className="h-5 w-5" />
                ) : (
                  <Sun className="h-5 w-5" />
                )}
              </Button>

              {/* Contact Button (Desktop) */}
              <Link to="/contact" className="hidden md:block">
                <Button variant="default" size="sm" className="bg-primary hover:bg-primary/90">
                  Contact
                </Button>
              </Link>

              {/* Mobile Menu */}
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild className="lg:hidden">
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                  <div className="flex flex-col gap-4 mt-8">
                    {navItems.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`px-4 py-3 text-lg font-medium rounded-lg transition-colors ${
                          isActive(item.path)
                            ? 'bg-primary/10 text-primary'
                            : 'text-foreground hover:bg-accent'
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                    <hr className="my-4" />
                    <Link
                      to="/contact"
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-4 py-3 text-lg font-medium rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                    >
                      Contact Us
                    </Link>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-20">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-muted/50 border-t">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img
                  src="/assets/logo.jpg"
                  alt="Spirit Covenant Logo"
                  className="w-12 h-12 object-contain"
                />
                <h3 className="font-bold text-sm">
                  SPIRIT COVENANT<br />INTERNATIONAL MINISTRY
                </h3>
              </div>
              <p className="text-muted-foreground text-sm">
                A Spirit-led church family focused on Christ, rooted in Scripture, 
                and committed to prophetic ministry, deliverance, discipleship, and revival.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/about" className="text-muted-foreground hover:text-foreground transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/leadership" className="text-muted-foreground hover:text-foreground transition-colors">
                    Leadership
                  </Link>
                </li>
                <li>
                  <Link to="/events" className="text-muted-foreground hover:text-foreground transition-colors">
                    Events
                  </Link>
                </li>
                <li>
                  <Link to="/sermons" className="text-muted-foreground hover:text-foreground transition-colors">
                    Sermons
                  </Link>
                </li>
                <li>
                  <Link to="/give" className="text-muted-foreground hover:text-foreground transition-colors">
                    Give
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-semibold mb-4">Contact Us</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href={`tel:${(settings?.contact_call || "078 662 5178").replace(/\D/g, "")}`}
                    className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    {settings?.contact_call || "078 662 5178"} (Call)
                  </a>
                </li>
                <li>
                  <a
                    href={`https://wa.me/27${(settings?.contact_whatsapp || "068 133 9153")
                      .replace(/\D/g, "")
                      .replace(/^0/, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {settings?.contact_whatsapp || "068 133 9153"} (WhatsApp)
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${settings?.email || "spiritcovenantim@gmail.com"}`}
                    className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    {settings?.email || "spiritcovenantim@gmail.com"}
                  </a>
                </li>
                <li>
                  <a
                    href={settings?.location_url || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <MapPin className="h-4 w-4" />
                    Get Directions
                  </a>
                </li>
              </ul>
            </div>

            {/* Social & Prayer */}
            <div>
              <h4 className="font-semibold mb-4">Connect With Us</h4>
              <div className="flex gap-3 mb-4">
                <a
                  href="https://youtube.com/@spirit_covenant"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-accent hover:bg-accent/80 transition-colors"
                  aria-label="YouTube"
                >
                  <Youtube className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="p-2 rounded-full bg-accent hover:bg-accent/80 transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="h-5 w-5" />
                </a>
              </div>
              <Link to="/prayer-request">
                <Button variant="outline" className="w-full">
                  Submit Prayer Request
                </Button>
              </Link>
            </div>
          </div>

          <div className="border-t mt-12 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Spirit Covenant International Ministry. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
