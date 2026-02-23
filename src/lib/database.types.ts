export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      admins: {
        Row: {
          id: string
          user_id: string
          email: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          email: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          email?: string
          created_at?: string
        }
      }
      site_settings: {
        Row: {
          id: string
          church_name: string
          contact_whatsapp: string
          contact_call: string
          email: string
          facebook_url: string
          tiktok_url: string
          youtube_channel_url: string
          location_url: string
          giving_bank_name: string
          giving_account_number: string
          giving_account_name: string
          giving_branch_code: string
          giving_instructions: string
          hero_title: string
          hero_subtitle: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          church_name?: string
          contact_whatsapp?: string
          contact_call?: string
          email?: string
          facebook_url?: string
          tiktok_url?: string
          youtube_channel_url?: string
          location_url?: string
          giving_bank_name?: string
          giving_account_number?: string
          giving_account_name?: string
          giving_branch_code?: string
          giving_instructions?: string
          hero_title?: string
          hero_subtitle?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          church_name?: string
          contact_whatsapp?: string
          contact_call?: string
          email?: string
          facebook_url?: string
          tiktok_url?: string
          youtube_channel_url?: string
          location_url?: string
          giving_bank_name?: string
          giving_account_number?: string
          giving_account_name?: string
          giving_branch_code?: string
          giving_instructions?: string
          hero_title?: string
          hero_subtitle?: string
          created_at?: string
          updated_at?: string
        }
      }
      youtube_playlists: {
        Row: {
          id: string
          name: string
          playlist_id: string
          description: string
          sort_order: number
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          playlist_id: string
          description?: string
          sort_order?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          playlist_id?: string
          description?: string
          sort_order?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      departments: {
        Row: {
          id: string
          name: string
          description: string
          leader_name: string
          contact: string
          sort_order: number
          is_published: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string
          leader_name?: string
          contact?: string
          sort_order?: number
          is_published?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string
          leader_name?: string
          contact?: string
          sort_order?: number
          is_published?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      leadership: {
        Row: {
          id: string
          name: string
          role: string
          bio: string
          image_url: string | null
          sort_order: number
          is_published: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          role: string
          bio?: string
          image_url?: string | null
          sort_order?: number
          is_published?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          role?: string
          bio?: string
          image_url?: string | null
          sort_order?: number
          is_published?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      events: {
        Row: {
          id: string
          title: string
          description: string
          event_date: string
          event_time: string
          location: string
          image_url: string | null
          is_published: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          description?: string
          event_date: string
          event_time?: string
          location?: string
          image_url?: string | null
          is_published?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string
          event_date?: string
          event_time?: string
          location?: string
          image_url?: string | null
          is_published?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      announcements: {
        Row: {
          id: string
          title: string
          content: string
          is_pinned: boolean
          is_published: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          content: string
          is_pinned?: boolean
          is_published?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          content?: string
          is_pinned?: boolean
          is_published?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      gallery_images: {
        Row: {
          id: string
          url: string
          caption: string
          sort_order: number
          created_at: string
        }
        Insert: {
          id?: string
          url: string
          caption?: string
          sort_order?: number
          created_at?: string
        }
        Update: {
          id?: string
          url?: string
          caption?: string
          sort_order?: number
          created_at?: string
        }
      }
      prayer_requests: {
        Row: {
          id: string
          name: string
          email: string
          phone: string
          request: string
          is_private: boolean
          is_read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          email: string
          phone?: string
          request: string
          is_private?: boolean
          is_read?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string
          phone?: string
          request?: string
          is_private?: boolean
          is_read?: boolean
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
