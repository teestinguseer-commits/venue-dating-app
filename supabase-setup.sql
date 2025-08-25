-- VenueMatch Database Setup for Supabase
-- Run this in your Supabase SQL editor

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Create custom types
CREATE TYPE gender_type AS ENUM ('male', 'female', 'non-binary', 'prefer-not-to-say');
CREATE TYPE venue_category_type AS ENUM ('bar', 'restaurant', 'cafe', 'club', 'gym', 'other');
CREATE TYPE message_type_type AS ENUM ('text', 'image', 'location');
CREATE TYPE report_reason_type AS ENUM ('inappropriate', 'spam', 'fake', 'harassment', 'other');
CREATE TYPE report_status_type AS ENUM ('pending', 'reviewed', 'resolved', 'dismissed');

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email TEXT UNIQUE,
    phone TEXT UNIQUE,
    display_name TEXT NOT NULL,
    avatar TEXT,
    bio TEXT,
    birth_date DATE,
    gender gender_type,
    interests TEXT[] DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_active_at TIMESTAMP WITH TIME ZONE
);

-- Create venues table
CREATE TABLE IF NOT EXISTS venues (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    description TEXT,
    address TEXT NOT NULL,
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    geohash TEXT NOT NULL,
    category venue_category_type NOT NULL,
    images TEXT[] DEFAULT '{}',
    owner_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    is_active BOOLEAN DEFAULT true,
    check_in_radius INTEGER DEFAULT 100,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create check_ins table
CREATE TABLE IF NOT EXISTS check_ins (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    venue_id UUID NOT NULL REFERENCES venues(id) ON DELETE CASCADE,
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    last_heartbeat TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, venue_id)
);

-- Create waves table
CREATE TABLE IF NOT EXISTS waves (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    from_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    to_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    venue_id UUID NOT NULL REFERENCES venues(id) ON DELETE CASCADE,
    message TEXT,
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(from_user_id, to_user_id, venue_id)
);

-- Create matches table
CREATE TABLE IF NOT EXISTS matches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user1_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    user2_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    venue_id UUID NOT NULL REFERENCES venues(id) ON DELETE CASCADE,
    matched_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    is_active BOOLEAN DEFAULT true,
    UNIQUE(user1_id, user2_id, venue_id)
);

-- Create messages table
CREATE TABLE IF NOT EXISTS messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    match_id UUID NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
    sender_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    message_type message_type_type DEFAULT 'text',
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create blocks table
CREATE TABLE IF NOT EXISTS blocks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    blocker_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    blocked_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    reason TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(blocker_id, blocked_user_id)
);

-- Create reports table
CREATE TABLE IF NOT EXISTS reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    reporter_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    reported_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    reason report_reason_type NOT NULL,
    description TEXT,
    status report_status_type DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    resolved_at TIMESTAMP WITH TIME ZONE
);

-- Create venue_qr_codes table
CREATE TABLE IF NOT EXISTS venue_qr_codes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    venue_id UUID NOT NULL REFERENCES venues(id) ON DELETE CASCADE,
    code TEXT UNIQUE NOT NULL,
    is_active BOOLEAN DEFAULT true,
    expires_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_phone ON users(phone);
CREATE INDEX IF NOT EXISTS idx_users_last_active ON users(last_active_at);

CREATE INDEX IF NOT EXISTS idx_venues_geohash ON venues(geohash);
CREATE INDEX IF NOT EXISTS idx_venues_location ON venues(latitude, longitude);
CREATE INDEX IF NOT EXISTS idx_venues_category ON venues(category);
CREATE INDEX IF NOT EXISTS idx_venues_owner ON venues(owner_id);

CREATE INDEX IF NOT EXISTS idx_check_ins_user ON check_ins(user_id);
CREATE INDEX IF NOT EXISTS idx_check_ins_venue ON check_ins(venue_id);
CREATE INDEX IF NOT EXISTS idx_check_ins_expires ON check_ins(expires_at);
CREATE INDEX IF NOT EXISTS idx_check_ins_heartbeat ON check_ins(last_heartbeat);

CREATE INDEX IF NOT EXISTS idx_waves_from_user ON waves(from_user_id);
CREATE INDEX IF NOT EXISTS idx_waves_to_user ON waves(to_user_id);
CREATE INDEX IF NOT EXISTS idx_waves_venue ON waves(venue_id);
CREATE INDEX IF NOT EXISTS idx_waves_created ON waves(created_at);

CREATE INDEX IF NOT EXISTS idx_matches_user1 ON matches(user1_id);
CREATE INDEX IF NOT EXISTS idx_matches_user2 ON matches(user2_id);
CREATE INDEX IF NOT EXISTS idx_matches_venue ON matches(venue_id);
CREATE INDEX IF NOT EXISTS idx_matches_matched ON matches(matched_at);

CREATE INDEX IF NOT EXISTS idx_messages_match ON messages(match_id);
CREATE INDEX IF NOT EXISTS idx_messages_sender ON messages(sender_id);
CREATE INDEX IF NOT EXISTS idx_messages_created ON messages(created_at);

CREATE INDEX IF NOT EXISTS idx_blocks_blocker ON blocks(blocker_id);
CREATE INDEX IF NOT EXISTS idx_blocks_blocked ON blocks(blocked_user_id);

CREATE INDEX IF NOT EXISTS idx_reports_reporter ON reports(reporter_id);
CREATE INDEX IF NOT EXISTS idx_reports_reported ON reports(reported_user_id);
CREATE INDEX IF NOT EXISTS idx_reports_status ON reports(status);
CREATE INDEX IF NOT EXISTS idx_reports_created ON reports(created_at);

CREATE INDEX IF NOT EXISTS idx_qr_codes_code ON venue_qr_codes(code);
CREATE INDEX IF NOT EXISTS idx_qr_codes_venue ON venue_qr_codes(venue_id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_venues_updated_at BEFORE UPDATE ON venues
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE venues ENABLE ROW LEVEL SECURITY;
ALTER TABLE check_ins ENABLE ROW LEVEL SECURITY;
ALTER TABLE waves ENABLE ROW LEVEL SECURITY;
ALTER TABLE matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE blocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE venue_qr_codes ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
-- Users can read their own profile and update it
CREATE POLICY "Users can view own profile" ON users
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON users
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON users
    FOR INSERT WITH CHECK (auth.uid() = id);

-- Venues are publicly readable
CREATE POLICY "Venues are publicly readable" ON venues
    FOR SELECT USING (true);

-- Only venue owners can modify venues
CREATE POLICY "Venue owners can modify venues" ON venues
    FOR ALL USING (auth.uid() = owner_id);

-- Check-ins: users can only see their own and others in the same venue
CREATE POLICY "Users can view own check-ins" ON check_ins
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can view venue check-ins" ON check_ins
    FOR SELECT USING (true);

CREATE POLICY "Users can create check-ins" ON check_ins
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own check-ins" ON check_ins
    FOR UPDATE USING (auth.uid() = user_id);

-- Waves: users can see waves sent to them and waves they sent
CREATE POLICY "Users can view received waves" ON waves
    FOR SELECT USING (auth.uid() = to_user_id);

CREATE POLICY "Users can view sent waves" ON waves
    FOR SELECT USING (auth.uid() = from_user_id);

CREATE POLICY "Users can create waves" ON waves
    FOR INSERT WITH CHECK (auth.uid() = from_user_id);

-- Matches: users can see their own matches
CREATE POLICY "Users can view own matches" ON matches
    FOR SELECT USING (auth.uid() = user1_id OR auth.uid() = user2_id);

-- Messages: users can see messages in their matches
CREATE POLICY "Users can view match messages" ON messages
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM matches 
            WHERE id = messages.match_id 
            AND (user1_id = auth.uid() OR user2_id = auth.uid())
        )
    );

CREATE POLICY "Users can create messages in their matches" ON messages
    FOR INSERT WITH CHECK (
        auth.uid() = sender_id AND
        EXISTS (
            SELECT 1 FROM matches 
            WHERE id = messages.match_id 
            AND (user1_id = auth.uid() OR user2_id = auth.uid())
        )
    );

-- Blocks: users can see their own blocks
CREATE POLICY "Users can view own blocks" ON blocks
    FOR SELECT USING (auth.uid() = blocker_id);

CREATE POLICY "Users can create blocks" ON blocks
    FOR INSERT WITH CHECK (auth.uid() = blocker_id);

-- Reports: users can see their own reports
CREATE POLICY "Users can view own reports" ON reports
    FOR SELECT USING (auth.uid() = reporter_id);

CREATE POLICY "Users can create reports" ON reports
    FOR INSERT WITH CHECK (auth.uid() = reporter_id);

-- QR codes: publicly readable
CREATE POLICY "QR codes are publicly readable" ON venue_qr_codes
    FOR SELECT USING (true);

-- Create storage buckets
INSERT INTO storage.buckets (id, name, public) VALUES ('avatars', 'avatars', true);
INSERT INTO storage.buckets (id, name, public) VALUES ('venue-assets', 'venue-assets', true);

-- Set up storage policies
CREATE POLICY "Avatar images are publicly accessible" ON storage.objects
    FOR SELECT USING (bucket_id = 'avatars');

CREATE POLICY "Users can upload their own avatar" ON storage.objects
    FOR INSERT WITH CHECK (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can update their own avatar" ON storage.objects
    FOR UPDATE USING (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can delete their own avatar" ON storage.objects
    FOR DELETE USING (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Venue assets are publicly accessible" ON storage.objects
    FOR SELECT USING (bucket_id = 'venue-assets');

CREATE POLICY "Venue owners can upload assets" ON storage.objects
    FOR INSERT WITH CHECK (bucket_id = 'venue-assets');

-- Create functions for common operations
CREATE OR REPLACE FUNCTION get_nearby_venues(
    user_lat DOUBLE PRECISION,
    user_lng DOUBLE PRECISION,
    radius_meters INTEGER DEFAULT 1000
)
RETURNS TABLE (
    id UUID,
    name TEXT,
    description TEXT,
    address TEXT,
    latitude DOUBLE PRECISION,
    longitude DOUBLE PRECISION,
    category venue_category_type,
    distance_meters DOUBLE PRECISION
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        v.id,
        v.name,
        v.description,
        v.address,
        v.latitude,
        v.longitude,
        v.category,
        (
            6371000 * acos(
                cos(radians(user_lat)) * 
                cos(radians(v.latitude)) * 
                cos(radians(v.longitude) - radians(user_lng)) + 
                sin(radians(user_lat)) * 
                sin(radians(v.latitude))
            )
        ) AS distance_meters
    FROM venues v
    WHERE v.is_active = true
    HAVING (
        6371000 * acos(
            cos(radians(user_lat)) * 
            cos(radians(v.latitude)) * 
            cos(radians(v.longitude) - radians(user_lng)) + 
            sin(radians(user_lat)) * 
            sin(radians(v.latitude))
        )
    ) <= radius_meters
    ORDER BY distance_meters;
END;
$$ LANGUAGE plpgsql;

-- Create function to get users in a venue
CREATE OR REPLACE FUNCTION get_users_in_venue(venue_uuid UUID)
RETURNS TABLE (
    user_id UUID,
    display_name TEXT,
    avatar TEXT,
    bio TEXT,
    interests TEXT[],
    last_active_at TIMESTAMP WITH TIME ZONE,
    check_in_time TIMESTAMP WITH TIME ZONE
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        u.id,
        u.display_name,
        u.avatar,
        u.bio,
        u.interests,
        u.last_active_at,
        c.created_at as check_in_time
    FROM users u
    INNER JOIN check_ins c ON u.id = c.user_id
    WHERE c.venue_id = venue_uuid
    AND c.is_active = true
    AND c.expires_at > NOW()
    ORDER BY c.last_heartbeat DESC;
END;
$$ LANGUAGE plpgsql;

-- Create function to create or update check-in
CREATE OR REPLACE FUNCTION create_or_update_checkin(
    user_uuid UUID,
    venue_uuid UUID,
    user_lat DOUBLE PRECISION,
    user_lng DOUBLE PRECISION
)
RETURNS UUID AS $$
DECLARE
    checkin_id UUID;
BEGIN
    INSERT INTO check_ins (user_id, venue_id, latitude, longitude, expires_at, last_heartbeat)
    VALUES (user_uuid, venue_uuid, user_lat, user_lng, NOW() + INTERVAL '1 hour', NOW())
    ON CONFLICT (user_id, venue_id)
    DO UPDATE SET
        latitude = EXCLUDED.latitude,
        longitude = EXCLUDED.longitude,
        expires_at = NOW() + INTERVAL '1 hour',
        last_heartbeat = NOW(),
        is_active = true
    RETURNING id INTO checkin_id;
    
    RETURN checkin_id;
END;
$$ LANGUAGE plpgsql;
