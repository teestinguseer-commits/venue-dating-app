import { createClient } from '@supabase/supabase-js';
import { Database } from '@venue-dating/types';

// For React Native, we'll use a different approach for environment variables
// You can use react-native-dotenv or expo-constants

// Your actual Supabase credentials
const SUPABASE_URL = 'https://tpuvsdwstsepqmtglonh.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRwdXZzZHdzdHNlcHFtdGdsb25oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYxNTQ5NjksImV4cCI6MjA3MTczMDk2OX0.4Zi6QgoxeFDeZP4VVgQPAbn2CIrOZb207ZhA4BO1sfg';
const SUPABASE_SERVICE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRwdXZzZHdzdHNlcHFtdGdsb25oIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NjE1NDk2OSwiZXhwIjoyMDcxNzMwOTY5fQ.gMP4ae87m3CD54ruTXqUT5NJtny_iRkjxKnnIQrAl_M';

// Create the Supabase client
export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false, // Disable for React Native
  },
  realtime: {
    params: {
      eventsPerSecond: 10,
    },
  },
});

// Admin client for server-side operations
export const supabaseAdmin = createClient<Database>(SUPABASE_URL, SUPABASE_SERVICE_KEY, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

// Auth helpers
export const auth = {
  // Sign up with email
  signUp: async (email: string, password: string, userData: any) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: userData,
      },
    });
    return { data, error };
  },

  // Sign in with email
  signIn: async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { data, error };
  },

  // Sign in with phone OTP
  signInWithPhone: async (phone: string) => {
    const { data, error } = await supabase.auth.signInWithOtp({
      phone,
    });
    return { data, error };
  },

  // Verify OTP
  verifyOtp: async (phone: string, token: string) => {
    const { data, error } = await supabase.auth.verifyOtp({
      phone,
      token,
      type: 'sms',
    });
    return { data, error };
  },

  // Sign out
  signOut: async () => {
    const { error } = await supabase.auth.signOut();
    return { error };
  },

  // Get current user
  getCurrentUser: async () => {
    const { data: { user }, error } = await supabase.auth.getUser();
    return { user, error };
  },

  // Get current session
  getCurrentSession: async () => {
    const { data: { session }, error } = await supabase.auth.getSession();
    return { session, error };
  },

  // Listen to auth changes
  onAuthStateChange: (callback: (event: string, session: any) => void) => {
    return supabase.auth.onAuthStateChange(callback);
  },
};

// Storage helpers for React Native
export const storage = {
  // Upload user avatar (React Native compatible)
  uploadAvatar: async (userId: string, fileUri: string, fileName?: string) => {
    const response = await fetch(fileUri);
    const blob = await response.blob();
    
    const fileExt = fileName ? fileName.split('.').pop() : 'jpg';
    const finalFileName = `${userId}-${Date.now()}.${fileExt}`;
    
    const { data, error } = await supabase.storage
      .from('avatars')
      .upload(finalFileName, blob, {
        cacheControl: '3600',
        upsert: false,
      });
    
    if (error) return { error };
    
    const { data: urlData } = supabase.storage
      .from('avatars')
      .getPublicUrl(finalFileName);
    
    return { url: urlData.publicUrl, error: null };
  },

  // Upload venue image (React Native compatible)
  uploadVenueImage: async (venueId: string, fileUri: string, fileName?: string) => {
    const response = await fetch(fileUri);
    const blob = await response.blob();
    
    const fileExt = fileName ? fileName.split('.').pop() : 'jpg';
    const finalFileName = `${venueId}-${Date.now()}.${fileExt}`;
    
    const { data, error } = await supabase.storage
      .from('venue-assets')
      .upload(finalFileName, blob, {
        cacheControl: '3600',
        upsert: false,
      });
    
    if (error) return { error };
    
    const { data: urlData } = supabase.storage
      .from('venue-assets')
      .getPublicUrl(finalFileName);
    
    return { url: urlData.publicUrl, error: null };
  },

  // Delete file
  deleteFile: async (bucket: string, path: string) => {
    const { error } = await supabase.storage
      .from(bucket)
      .remove([path]);
    
    return { error };
  },
};

// Realtime helpers
export const realtime = {
  // Subscribe to venue check-ins
  subscribeToVenueCheckIns: (venueId: string, callback: (payload: any) => void) => {
    return supabase
      .channel(`venue-${venueId}-checkins`)
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'check_ins',
        filter: `venue_id=eq.${venueId}`,
      }, callback)
      .subscribe();
  },

  // Subscribe to user waves
  subscribeToWaves: (userId: string, callback: (payload: any) => void) => {
    return supabase
      .channel(`user-${userId}-waves`)
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'waves',
        filter: `to_user_id=eq.${userId}`,
      }, callback)
      .subscribe();
  },

  // Subscribe to matches
  subscribeToMatches: (userId: string, callback: (payload: any) => void) => {
    return supabase
      .channel(`user-${userId}-matches`)
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'matches',
        filter: `user1_id=eq.${userId} OR user2_id=eq.${userId}`,
      }, callback)
      .subscribe();
  },

  // Subscribe to messages
  subscribeToMessages: (matchId: string, callback: (payload: any) => void) => {
    return supabase
      .channel(`match-${matchId}-messages`)
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'messages',
        filter: `match_id=eq.${matchId}`,
      }, callback)
      .subscribe();
  },

  // Presence for venue check-ins
  subscribeToVenuePresence: (venueId: string, userId: string, callback: (payload: any) => void) => {
    return supabase
      .channel(`venue-${venueId}-presence`)
      .on('presence', { event: 'sync' }, callback)
      .on('presence', { event: 'join' }, callback)
      .on('presence', { event: 'leave' }, callback)
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          await supabase.channel(`venue-${venueId}-presence`).track({
            user_id: userId,
            venue_id: venueId,
            timestamp: new Date().toISOString(),
          });
        }
      });
  },
};

// Database helpers
export const db = {
  // Get nearby venues
  getNearbyVenues: async (latitude: number, longitude: number, radiusMeters: number = 1000) => {
    const { data, error } = await supabase.rpc('get_nearby_venues', {
      user_lat: latitude,
      user_lng: longitude,
      radius_meters: radiusMeters,
    });
    return { data, error };
  },

  // Get users in a venue
  getUsersInVenue: async (venueId: string) => {
    const { data, error } = await supabase.rpc('get_users_in_venue', {
      venue_uuid: venueId,
    });
    return { data, error };
  },

  // Create or update check-in
  createOrUpdateCheckIn: async (userId: string, venueId: string, latitude: number, longitude: number) => {
    const { data, error } = await supabase.rpc('create_or_update_checkin', {
      user_uuid: userId,
      venue_uuid: venueId,
      user_lat: latitude,
      user_lng: longitude,
    });
    return { data, error };
  },

  // Send a wave
  sendWave: async (fromUserId: string, toUserId: string, venueId: string, message?: string) => {
    const { data, error } = await supabase
      .from('waves')
      .insert({
        from_user_id: fromUserId,
        to_user_id: toUserId,
        venue_id: venueId,
        message,
      });
    return { data, error };
  },

  // Get user's waves
  getUserWaves: async (userId: string) => {
    const { data, error } = await supabase
      .from('waves')
      .select(`
        *,
        from_user:users!waves_from_user_id_fkey(display_name, avatar),
        to_user:users!waves_to_user_id_fkey(display_name, avatar),
        venue:venues!waves_venue_id_fkey(name, category)
      `)
      .or(`from_user_id.eq.${userId},to_user_id.eq.${userId}`)
      .order('created_at', { ascending: false });
    
    return { data, error };
  },

  // Get user's matches
  getUserMatches: async (userId: string) => {
    const { data, error } = await supabase
      .from('matches')
      .select(`
        *,
        user1:users!matches_user1_id_fkey(display_name, avatar, bio),
        user2:users!matches_user2_id_fkey(display_name, avatar, bio),
        venue:venues!matches_venue_id_fkey(name, category, address)
      `)
      .or(`user1_id.eq.${userId},user2_id.eq.${userId}`)
      .eq('is_active', true)
      .order('matched_at', { ascending: false });
    
    return { data, error };
  },

  // Get match messages
  getMatchMessages: async (matchId: string) => {
    const { data, error } = await supabase
      .from('messages')
      .select(`
        *,
        sender:users!messages_sender_id_fkey(display_name, avatar)
      `)
      .eq('match_id', matchId)
      .order('created_at', { ascending: true });
    
    return { data, error };
  },

  // Send a message
  sendMessage: async (matchId: string, senderId: string, content: string, messageType: 'text' | 'image' | 'location' = 'text') => {
    const { data, error } = await supabase
      .from('messages')
      .insert({
        match_id: matchId,
        sender_id: senderId,
        content,
        message_type: messageType,
      });
    return { data, error };
  },
};
