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
      users: {
        Row: {
          id: string
          email: string | null
          phone: string | null
          display_name: string
          avatar: string | null
          bio: string | null
          birth_date: string | null
          gender: 'male' | 'female' | 'non-binary' | 'prefer-not-to-say' | null
          interests: string[]
          created_at: string
          updated_at: string
          last_active_at: string | null
        }
        Insert: {
          id?: string
          email?: string | null
          phone?: string | null
          display_name: string
          avatar?: string | null
          bio?: string | null
          birth_date?: string | null
          gender?: 'male' | 'female' | 'non-binary' | 'prefer-not-to-say' | null
          interests?: string[]
          created_at?: string
          updated_at?: string
          last_active_at?: string | null
        }
        Update: {
          id?: string
          email?: string | null
          phone?: string | null
          display_name?: string
          avatar?: string | null
          bio?: string | null
          birth_date?: string | null
          gender?: 'male' | 'female' | 'non-binary' | 'prefer-not-to-say' | null
          interests?: string[]
          created_at?: string
          updated_at?: string
          last_active_at?: string | null
        }
      }
      venues: {
        Row: {
          id: string
          name: string
          description: string | null
          address: string
          latitude: number
          longitude: number
          geohash: string
          category: 'bar' | 'restaurant' | 'cafe' | 'club' | 'gym' | 'other'
          images: string[]
          owner_id: string
          is_active: boolean
          check_in_radius: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          address: string
          latitude: number
          longitude: number
          geohash: string
          category: 'bar' | 'restaurant' | 'cafe' | 'club' | 'gym' | 'other'
          images?: string[]
          owner_id: string
          is_active?: boolean
          check_in_radius?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          address?: string
          latitude?: number
          longitude?: number
          geohash?: string
          category?: 'bar' | 'restaurant' | 'cafe' | 'club' | 'gym' | 'other'
          images?: string[]
          owner_id?: string
          is_active?: boolean
          check_in_radius?: number
          created_at?: string
          updated_at?: string
        }
      }
      check_ins: {
        Row: {
          id: string
          user_id: string
          venue_id: string
          latitude: number
          longitude: number
          expires_at: string
          last_heartbeat: string
          is_active: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          venue_id: string
          latitude: number
          longitude: number
          expires_at?: string
          last_heartbeat?: string
          is_active?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          venue_id?: string
          latitude?: number
          longitude?: number
          expires_at?: string
          last_heartbeat?: string
          is_active?: boolean
          created_at?: string
        }
      }
      waves: {
        Row: {
          id: string
          from_user_id: string
          to_user_id: string
          venue_id: string
          message: string | null
          is_read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          from_user_id: string
          to_user_id: string
          venue_id: string
          message?: string | null
          is_read?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          from_user_id?: string
          to_user_id?: string
          venue_id?: string
          message?: string | null
          is_read?: boolean
          created_at?: string
        }
      }
      matches: {
        Row: {
          id: string
          user1_id: string
          user2_id: string
          venue_id: string
          matched_at: string
          is_active: boolean
        }
        Insert: {
          id?: string
          user1_id: string
          user2_id: string
          venue_id: string
          matched_at?: string
          is_active?: boolean
        }
        Update: {
          id?: string
          user1_id?: string
          user2_id?: string
          venue_id?: string
          matched_at?: string
          is_active?: boolean
        }
      }
      messages: {
        Row: {
          id: string
          match_id: string
          sender_id: string
          content: string
          message_type: 'text' | 'image' | 'location'
          is_read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          match_id: string
          sender_id: string
          content: string
          message_type?: 'text' | 'image' | 'location'
          is_read?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          match_id?: string
          sender_id?: string
          content?: string
          message_type?: 'text' | 'image' | 'location'
          is_read?: boolean
          created_at?: string
        }
      }
      blocks: {
        Row: {
          id: string
          blocker_id: string
          blocked_user_id: string
          reason: string | null
          created_at: string
        }
        Insert: {
          id?: string
          blocker_id: string
          blocked_user_id: string
          reason?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          blocker_id?: string
          blocked_user_id?: string
          reason?: string | null
          created_at?: string
        }
      }
      reports: {
        Row: {
          id: string
          reporter_id: string
          reported_user_id: string
          reason: 'inappropriate' | 'spam' | 'fake' | 'harassment' | 'other'
          description: string | null
          status: 'pending' | 'reviewed' | 'resolved' | 'dismissed'
          created_at: string
          resolved_at: string | null
        }
        Insert: {
          id?: string
          reporter_id: string
          reported_user_id: string
          reason: 'inappropriate' | 'spam' | 'fake' | 'harassment' | 'other'
          description?: string | null
          status?: 'pending' | 'reviewed' | 'resolved' | 'dismissed'
          created_at?: string
          resolved_at?: string | null
        }
        Update: {
          id?: string
          reporter_id?: string
          reported_user_id?: string
          reason?: 'inappropriate' | 'spam' | 'fake' | 'harassment' | 'other'
          description?: string | null
          status?: 'pending' | 'reviewed' | 'resolved' | 'dismissed'
          created_at?: string
          resolved_at?: string | null
        }
      }
      venue_qr_codes: {
        Row: {
          id: string
          venue_id: string
          code: string
          is_active: boolean
          expires_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          venue_id: string
          code: string
          is_active?: boolean
          expires_at?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          venue_id?: string
          code?: string
          is_active?: boolean
          expires_at?: string | null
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
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
