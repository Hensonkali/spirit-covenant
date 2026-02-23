// Site Settings
export interface SiteSettings {
  id: string;
  church_name: string;
  contact_whatsapp: string;
  contact_call: string;
  email: string;
  facebook_url: string;
  tiktok_url: string;
  youtube_channel_url: string;
  location_url: string;
  giving_bank_name: string;
  giving_account_number: string;
  giving_account_name: string;
  giving_branch_code: string;
  giving_instructions: string;
  hero_title: string;
  hero_subtitle: string;
  created_at?: string;
  updated_at?: string;
}

// YouTube Playlists
export interface YouTubePlaylist {
  id: string;
  name: string;
  playlist_id: string;
  description: string;
  sort_order: number;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

// Department
export interface Department {
  id: string;
  name: string;
  description: string;
  leader_name: string;
  contact: string;
  sort_order: number;
  is_published: boolean;
  created_at?: string;
  updated_at?: string;
}

// Leadership
export interface Leadership {
  id: string;
  name: string;
  role: string;
  bio: string;
  image_url: string | null;
  sort_order: number;
  is_published: boolean;
  created_at?: string;
  updated_at?: string;
}

// Event
export interface ChurchEvent {
  id: string;
  title: string;
  description: string;
  event_date: string;
  event_time: string;
  location: string;
  image_url: string | null;
  is_published: boolean;
  created_at?: string;
  updated_at?: string;
}

// Announcement
export interface Announcement {
  id: string;
  title: string;
  content: string;
  is_pinned: boolean;
  is_published: boolean;
  created_at?: string;
  updated_at?: string;
}

// Gallery Image
export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
  sort_order: number;
  created_at?: string;
}

// Prayer Request
export interface PrayerRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  request: string;
  is_private: boolean;
  is_read: boolean;
  created_at?: string;
}

// Admin User
export interface Admin {
  id: string;
  user_id: string;
  email: string;
  created_at?: string;
}

// User
export interface User {
  id: string;
  email: string;
  user_metadata?: {
    full_name?: string;
    avatar_url?: string;
  };
}
