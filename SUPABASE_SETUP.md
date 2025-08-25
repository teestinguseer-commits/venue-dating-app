# 🚀 Supabase Setup Guide for VenueMatch

This guide will walk you through setting up Supabase for your venue dating app, including database setup, authentication, storage, and real-time features.

## 📋 Prerequisites

- A Supabase account (free tier available)
- Basic knowledge of SQL (optional, we provide the scripts)
- Your app's environment variables ready

## 🎯 Step-by-Step Setup

### 1. Create a Supabase Project

1. **Go to [supabase.com](https://supabase.com)** and sign in/sign up
2. **Click "New Project"**
3. **Choose your organization** (or create one)
4. **Fill in project details:**
   - Name: `venue-match` (or your preferred name)
   - Database Password: Create a strong password (save this!)
   - Region: Choose closest to your users
   - Pricing Plan: Free tier is sufficient to start
5. **Click "Create new project"**
6. **Wait for setup to complete** (usually 2-3 minutes)

### 2. Get Your Project Credentials

1. **Go to Project Settings** (gear icon in sidebar)
2. **Click "API"** in the left menu
3. **Copy these values:**
   - Project URL (looks like: `https://abcdefghijklmnop.supabase.co`)
   - Anon/public key (starts with `eyJ...`)
   - Service role key (starts with `eyJ...`) - **Keep this secret!**

### 3. Set Up Environment Variables

1. **Copy the `env.example` file to `.env.local`:**
   ```bash
   cp env.example .env.local
   ```

2. **Fill in your Supabase credentials:**
   ```env
   # Supabase Configuration
   NEXT_PUBLIC_SUPABASE_URL="https://your-project-id.supabase.co"
   NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
   SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"
   
   # Database (Supabase provides this)
   DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres"
   ```

### 4. Set Up the Database

1. **Go to your Supabase project dashboard**
2. **Click "SQL Editor"** in the left sidebar
3. **Click "New query"**
4. **Copy and paste the entire contents of `supabase-setup.sql`**
5. **Click "Run"** to execute the script

This will create:
- ✅ All database tables
- ✅ Proper indexes for performance
- ✅ Row Level Security (RLS) policies
- ✅ Storage buckets for avatars and venue images
- ✅ Helper functions for common operations

### 5. Configure Authentication

1. **Go to "Authentication" → "Settings"** in your Supabase dashboard
2. **Configure email settings:**
   - Enable "Enable email confirmations"
   - Set "Secure email change" to enabled
   - Configure your SMTP settings (optional)

3. **Configure phone settings:**
   - Enable "Enable phone confirmations"
   - Set up SMS provider (Twilio recommended)

4. **Configure social providers** (optional):
   - Google OAuth
   - Apple Sign-In
   - Facebook Login

### 6. Set Up Storage

1. **Go to "Storage"** in your Supabase dashboard
2. **Verify buckets were created:**
   - `avatars` - for user profile pictures
   - `venue-assets` - for venue images

3. **Configure storage policies** (already done in the SQL script)

### 7. Test the Setup

1. **Go to "Table Editor"** in your Supabase dashboard
2. **Verify tables exist:**
   - `users`
   - `venues`
   - `check_ins`
   - `waves`
   - `matches`
   - `messages`
   - `blocks`
   - `reports`
   - `venue_qr_codes`

3. **Check RLS policies** are enabled for each table

## 🔧 Configuration Options

### Authentication Methods

You can enable/disable these in **Authentication → Settings**:

- **Email/Password**: ✅ Enabled by default
- **Phone OTP**: ✅ Enable for mobile-first experience
- **Magic Links**: ✅ Enable for passwordless login
- **Social Login**: ⚠️ Requires additional setup

### Storage Configuration

**Avatar Storage:**
- Max file size: 5MB
- Allowed types: jpg, jpeg, png, gif
- Public access: ✅ Yes

**Venue Assets:**
- Max file size: 10MB
- Allowed types: jpg, jpeg, png, gif
- Public access: ✅ Yes

### Real-time Features

**Channels configured:**
- Venue check-ins: `venue-{id}-checkins`
- User waves: `user-{id}-waves`
- Matches: `user-{id}-matches`
- Messages: `match-{id}-messages`
- Presence: `venue-{id}-presence`

## 🚨 Security Considerations

### Row Level Security (RLS)

All tables have RLS enabled with policies that ensure:
- Users can only see their own data
- Venues are publicly readable
- Check-ins are visible to venue participants
- Messages are only visible to matched users

### API Keys

- **Anon Key**: Safe to expose in client code
- **Service Role Key**: Keep secret, only use server-side
- **Database URL**: Keep secret, contains password

### Storage Security

- Users can only upload to their own avatar folder
- Venue owners can upload venue assets
- All files are publicly readable (for app functionality)

## 🧪 Testing Your Setup

### 1. Test Authentication

```bash
# Test signup
curl -X POST 'https://your-project.supabase.co/auth/v1/signup' \
  -H "apikey: your-anon-key" \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### 2. Test Database Connection

```bash
# Test query
curl -X POST 'https://your-project.supabase.co/rest/v1/rpc/get_nearby_venues' \
  -H "apikey: your-anon-key" \
  -H "Authorization: Bearer your-anon-key" \
  -H "Content-Type: application/json" \
  -d '{"user_lat":37.7749,"user_lng":-122.4194,"radius_meters":1000}'
```

### 3. Test Storage

```bash
# Test file upload (requires authentication)
# This will be tested through your app
```

## 🔍 Troubleshooting

### Common Issues

**"Invalid API key" error:**
- Check your anon key is correct
- Ensure you're using the right project URL

**"RLS policy violation" error:**
- Verify RLS is enabled on tables
- Check that policies are created correctly
- Ensure user is authenticated

**"Storage bucket not found" error:**
- Run the SQL setup script again
- Check bucket names match exactly

**"Function not found" error:**
- Run the SQL setup script again
- Check function names in the script

### Getting Help

1. **Check Supabase logs** in your dashboard
2. **Review RLS policies** for the specific table
3. **Verify environment variables** are set correctly
4. **Check Supabase status** at [status.supabase.com](https://status.supabase.com)

## 📱 Next Steps

After completing this setup:

1. **Test your app** with real Supabase backend
2. **Implement real-time features** using the provided channels
3. **Add push notifications** for matches and waves
4. **Set up monitoring** and analytics
5. **Configure backups** and disaster recovery

## 🎉 You're All Set!

Your Supabase backend is now configured with:
- ✅ Secure authentication system
- ✅ Real-time database with RLS
- ✅ File storage for images
- ✅ Optimized queries and indexes
- ✅ Security policies in place

You can now run your venue dating app with a production-ready backend!

---

**Need help?** Check the [Supabase documentation](https://supabase.com/docs) or create an issue in your project repository.
