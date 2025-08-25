import { createClient } from '@supabase/supabase-js';
import { Database } from './types';

// Environment variables - these will be set at runtime
const getEnvVar = (key: string): string => {
  if (typeof process !== 'undefined' && process.env) {
    return process.env[key] || '';
  }
  // For React Native, we'll need to handle this differently
  return '';
};

// Default to your actual Supabase project
const supabaseUrl = getEnvVar('NEXT_PUBLIC_SUPABASE_URL') || 'https://tpuvsdwstsepqmtglonh.supabase.co';
const supabaseAnonKey = getEnvVar('NEXT_PUBLIC_SUPABASE_ANON_KEY') || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRwdXZzZHdzdHNlcHFtdGdsb25oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYxNTQ5NjksImV4cCI6MjA3MTczMDk2OX0.4Zi6QgoxeFDeZP4VVgQPAbn2CIrOZb207ZhA4BO1sfg';
const supabaseServiceKey = getEnvVar('SUPABASE_SERVICE_ROLE_KEY') || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRwdXZzZHdzdHNlcHFtdGdsb25oIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NjE1NDk2OSwiZXhwIjoyMDcxNzMwOTY5fQ.gMP4ae87m3CD54ruTXqUT5NJtny_iRkjxKnnIQrAl_M';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Missing Supabase environment variables. Please check your configuration.');
}

// Client for browser/mobile apps (uses anon key)
export const supabase = createClient<Database>(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key',
  {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true,
    },
    realtime: {
      params: {
        eventsPerSecond: 10,
      },
    },
  }
);

// Admin client for server-side operations (uses service role key)
export const supabaseAdmin = createClient<Database>(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseServiceKey || 'placeholder-service-key',
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  }
);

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

// Storage helpers
export const storage = {
  // Upload user avatar
  uploadAvatar: async (userId: string, file: File) => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${userId}-${Date.now()}.${fileExt}`;
    
    const { data, error } = await supabase.storage
      .from('avatars')
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false,
      });
    
    if (error) return { error };
    
    const { data: urlData } = supabase.storage
      .from('avatars')
      .getPublicUrl(fileName);
    
    return { url: urlData.publicUrl, error: null };
  },

  // Upload venue image
  uploadVenueImage: async (venueId: string, file: File) => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${venueId}-${Date.now()}.${fileExt}`;
    
    const { data, error } = await supabase.storage
      .from('venue-assets')
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false,
      });
    
    if (error) return { error };
    
    const { data: urlData } = supabase.storage
      .from('venue-assets')
      .getPublicUrl(fileName);
    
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
