import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { AuthProvider } from '@/contexts/AuthContext';
import { Toaster } from '@/components/ui/sonner';

// Public Layout
import PublicLayout from '@/components/public/PublicLayout';

// Public Pages
import Home from '@/pages/public/Home';
import About from '@/pages/public/About';
import Leadership from '@/pages/public/Leadership';
import Events from '@/pages/public/Events';
import Announcements from '@/pages/public/Announcements';
import Departments from '@/pages/public/Departments';
import Gallery from '@/pages/public/Gallery';
import Sermons from '@/pages/public/Sermons';
import Testimonies from '@/pages/public/Testimonies';
import Give from '@/pages/public/Give';
import Contact from '@/pages/public/Contact';
import PrayerRequest from '@/pages/public/PrayerRequest';

// Admin Pages
import AdminLogin from '@/pages/admin/AdminLogin';
import AdminDashboard from '@/pages/admin/AdminDashboard';
import AdminSettings from '@/pages/admin/AdminSettings';
import AdminDepartments from '@/pages/admin/AdminDepartments';
import AdminLeadership from '@/pages/admin/AdminLeadership';
import AdminEvents from '@/pages/admin/AdminEvents';
import AdminAnnouncements from '@/pages/admin/AdminAnnouncements';
import AdminGallery from '@/pages/admin/AdminGallery';
import AdminPrayerRequests from '@/pages/admin/AdminPrayerRequests';
import AdminYouTube from '@/pages/admin/AdminYouTube';

// Protected Route Component
import ProtectedRoute from '@/components/admin/ProtectedRoute';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<PublicLayout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="leadership" element={<Leadership />} />
              <Route path="events" element={<Events />} />
              <Route path="announcements" element={<Announcements />} />
              <Route path="departments" element={<Departments />} />
              <Route path="gallery" element={<Gallery />} />
              <Route path="sermons" element={<Sermons />} />
              <Route path="testimonies" element={<Testimonies />} />
              <Route path="give" element={<Give />} />
              <Route path="contact" element={<Contact />} />
              <Route path="prayer-request" element={<PrayerRequest />} />
            </Route>

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminLogin />} />
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/settings"
              element={
                <ProtectedRoute>
                  <AdminSettings />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/departments"
              element={
                <ProtectedRoute>
                  <AdminDepartments />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/leadership"
              element={
                <ProtectedRoute>
                  <AdminLeadership />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/events"
              element={
                <ProtectedRoute>
                  <AdminEvents />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/announcements"
              element={
                <ProtectedRoute>
                  <AdminAnnouncements />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/gallery"
              element={
                <ProtectedRoute>
                  <AdminGallery />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/prayer-requests"
              element={
                <ProtectedRoute>
                  <AdminPrayerRequests />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/youtube"
              element={
                <ProtectedRoute>
                  <AdminYouTube />
                </ProtectedRoute>
              }
            />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
        <Toaster position="top-right" />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
