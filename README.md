# VenueMatch - Real-Time Venue Dating App

A beautiful, mobile-friendly application that connects people in real-time at venues through check-ins, waves, and matches.

## 🚀 Features

### Core Functionality
- **Real-time Check-ins**: Check in to nearby venues with location verification
- **Venue Discovery**: Find and explore venues based on your location
- **People Discovery**: See who's currently at venues you're interested in
- **Wave System**: Send waves to people you're interested in
- **Matching**: Get notified when there's mutual interest
- **In-venue Chat**: Ephemeral chat that expires when you leave the venue

### Safety Features
- **Block/Report System**: Block unwanted users and report inappropriate behavior
- **Moderation Dashboard**: Admin tools for venue owners and moderators
- **Privacy Controls**: Control who can see your profile and location

### Technical Features
- **Real-time Updates**: Live presence and chat using Supabase Realtime
- **Push Notifications**: Get notified about matches and waves
- **Location Services**: Geofencing and geohash-based venue discovery
- **Cross-platform**: iOS and Android mobile apps + Web admin portal

## 🏗️ Architecture

### Monorepo Structure
```
venue-dating-app/
├── apps/
│   ├── mobile/          # Expo React Native app (iOS/Android)
│   └── web/             # Next.js admin portal & BFF API
├── packages/
│   ├── types/           # Shared TypeScript types & Zod schemas
│   ├── db/              # Prisma schema & database utilities
│   ├── ui/              # Shared UI components
│   └── config/          # Shared configuration
```

### Tech Stack
- **Frontend**: React Native (Expo), Next.js 14
- **Backend**: Supabase (PostgreSQL, Auth, Realtime, Storage)
- **Database**: Prisma ORM with PostgreSQL
- **State Management**: Zustand, React Query
- **UI**: Custom design system with Tailwind CSS
- **Maps**: React Native Maps, Google Maps API
- **Notifications**: Expo Push Notifications
- **Analytics**: PostHog

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Expo CLI
- Supabase account
- PostgreSQL database

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd venue-dating-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Fill in your Supabase credentials and other config
   ```

4. **Set up the database**
   ```bash
   npm run db:generate
   npm run db:push
   ```

5. **Start development servers**
   ```bash
   # Start both mobile and web apps
   npm run dev
   
   # Or start individually
   npm run dev:mobile
   npm run dev:web
   ```

### Environment Variables

Create a `.env.local` file with:

```env
# Database
DATABASE_URL="postgresql://..."

# Supabase
NEXT_PUBLIC_SUPABASE_URL="https://..."
NEXT_PUBLIC_SUPABASE_ANON_KEY="..."
SUPABASE_SERVICE_ROLE_KEY="..."

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
EXPO_ACCESS_TOKEN="..."

# Analytics
NEXT_PUBLIC_POSTHOG_KEY="..."
```

## 📱 Mobile App

### Features
- **Home Screen**: Map view with nearby venues and people
- **Venues**: Browse and search venues by category
- **Matches**: View and chat with your matches
- **Profile**: Manage your profile and preferences

### Development
```bash
cd apps/mobile
npm run start        # Start Expo dev server
npm run android      # Run on Android
npm run ios          # Run on iOS
npm run build:android # Build for Android
npm run build:ios    # Build for iOS
```

## 🌐 Web Admin Portal

### Features
- **Venue Management**: CRUD operations for venues
- **User Management**: View and moderate users
- **Analytics Dashboard**: Check-in statistics and insights
- **Moderation Tools**: Handle reports and blocks
- **QR Code Generation**: Generate check-in codes for venues

### Development
```bash
cd apps/web
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
```

## 🗄️ Database Schema

### Key Models
- **User**: User profiles and preferences
- **Venue**: Venue information and settings
- **CheckIn**: User check-ins with expiration
- **Wave**: Interest signals between users
- **Match**: Mutual connections
- **Message**: Chat messages between matches
- **Block/Report**: Safety and moderation

### Database Setup
```bash
# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Run migrations
npm run db:migrate

# Open Prisma Studio
npm run db:studio
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/signin` - User sign in
- `POST /api/auth/signup` - User registration
- `POST /api/auth/signout` - User sign out

### Venues
- `GET /api/venues` - List venues
- `GET /api/venues/nearby` - Find nearby venues
- `POST /api/venues/:id/checkin` - Check in to venue
- `DELETE /api/venues/:id/checkout` - Check out from venue

### Social
- `POST /api/waves` - Send wave to user
- `GET /api/matches` - Get user matches
- `POST /api/messages` - Send message to match

### Safety
- `POST /api/safety/block` - Block user
- `POST /api/safety/report` - Report user

## 🎨 UI Components

### Shared Components
- **Button**: Multiple variants and sizes
- **Card**: Flexible container component
- **UserCard**: User profile display
- **VenueCard**: Venue information display
- **Input**: Form input components
- **Modal**: Overlay components

### Design System
- **Colors**: Primary, secondary, semantic color palette
- **Typography**: Consistent font scales and weights
- **Spacing**: 8px grid system
- **Shadows**: Elevation and depth
- **Animations**: Smooth transitions and micro-interactions

## 🚀 Deployment

### Mobile App
```bash
# Build for production
npm run build:mobile

# Submit to app stores
npm run submit
```

### Web App
```bash
# Build for production
npm run build:web

# Deploy to Vercel
vercel --prod
```

## 📊 Analytics & Monitoring

### Metrics Tracked
- Daily active users
- Check-ins per venue
- Wave to match conversion
- User engagement patterns
- Venue popularity

### Tools
- **PostHog**: User analytics and funnels
- **Supabase**: Database monitoring
- **Expo**: App performance metrics

## 🔒 Security & Privacy

### Data Protection
- Row-level security policies
- Encrypted data transmission
- User consent management
- GDPR compliance features

### Safety Features
- User verification systems
- Content moderation tools
- Emergency contact features
- Location privacy controls

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

### Development Guidelines
- Follow TypeScript best practices
- Use the shared design system
- Write meaningful commit messages
- Test on both platforms

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: [docs.venuematch.com](https://docs.venuematch.com)
- **Issues**: [GitHub Issues](https://github.com/venuematch/issues)
- **Discord**: [Join our community](https://discord.gg/venuematch)

## 🙏 Acknowledgments

- Built with [Expo](https://expo.dev/)
- Powered by [Supabase](https://supabase.com/)
- UI components inspired by modern design systems
- Community feedback and contributions

---

Made with ❤️ by the VenueMatch team
