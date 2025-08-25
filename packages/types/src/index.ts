import { z } from 'zod';

// User Types
export const UserSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  displayName: z.string().min(1).max(50),
  avatar: z.string().url().optional(),
  bio: z.string().max(500).optional(),
  birthDate: z.date().optional(),
  gender: z.enum(['male', 'female', 'non-binary', 'prefer-not-to-say']).optional(),
  interests: z.array(z.string()).max(10).optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
  lastActiveAt: z.date().optional(),
});

export const CreateUserSchema = UserSchema.omit({ 
  id: true, 
  createdAt: true, 
  updatedAt: true,
  lastActiveAt: true 
});

export const UpdateUserSchema = CreateUserSchema.partial();

export type User = z.infer<typeof UserSchema>;
export type CreateUser = z.infer<typeof CreateUserSchema>;
export type UpdateUser = z.infer<typeof UpdateUserSchema>;

// Venue Types
export const VenueSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).max(100),
  description: z.string().max(1000).optional(),
  address: z.string().min(1),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  geohash: z.string(),
  category: z.enum(['bar', 'restaurant', 'cafe', 'club', 'gym', 'other']),
  images: z.array(z.string().url()).max(10).optional(),
  ownerId: z.string().uuid(),
  isActive: z.boolean().default(true),
  checkInRadius: z.number().min(10).max(1000).default(100), // meters
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const CreateVenueSchema = VenueSchema.omit({ 
  id: true, 
  createdAt: true, 
  updatedAt: true 
});

export type Venue = z.infer<typeof VenueSchema>;
export type CreateVenue = z.infer<typeof CreateVenueSchema>;

// Check-in Types
export const CheckInSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  venueId: z.string().uuid(),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  expiresAt: z.date(),
  lastHeartbeat: z.date(),
  isActive: z.boolean().default(true),
  createdAt: z.date(),
});

export const CreateCheckInSchema = CheckInSchema.omit({ 
  id: true, 
  createdAt: true,
  expiresAt: true,
  lastHeartbeat: true,
  isActive: true
});

export type CheckIn = z.infer<typeof CheckInSchema>;
export type CreateCheckIn = z.infer<typeof CreateCheckInSchema>;

// Wave Types
export const WaveSchema = z.object({
  id: z.string().uuid(),
  fromUserId: z.string().uuid(),
  toUserId: z.string().uuid(),
  venueId: z.string().uuid(),
  message: z.string().max(200).optional(),
  isRead: z.boolean().default(false),
  createdAt: z.date(),
});

export const CreateWaveSchema = WaveSchema.omit({ 
  id: true, 
  createdAt: true,
  isRead: true
});

export type Wave = z.infer<typeof WaveSchema>;
export type CreateWave = z.infer<typeof CreateWaveSchema>;

// Match Types
export const MatchSchema = z.object({
  id: z.string().uuid(),
  user1Id: z.string().uuid(),
  user2Id: z.string().uuid(),
  venueId: z.string().uuid(),
  matchedAt: z.date(),
  isActive: z.boolean().default(true),
});

export type Match = z.infer<typeof MatchSchema>;

// Message Types
export const MessageSchema = z.object({
  id: z.string().uuid(),
  matchId: z.string().uuid(),
  senderId: z.string().uuid(),
  content: z.string().min(1).max(1000),
  messageType: z.enum(['text', 'image', 'location']).default('text'),
  isRead: z.boolean().default(false),
  createdAt: z.date(),
});

export const CreateMessageSchema = MessageSchema.omit({ 
  id: true, 
  createdAt: true,
  isRead: true
});

export type Message = z.infer<typeof MessageSchema>;
export type CreateMessage = z.infer<typeof CreateMessageSchema>;

// Block Types
export const BlockSchema = z.object({
  id: z.string().uuid(),
  blockerId: z.string().uuid(),
  blockedUserId: z.string().uuid(),
  reason: z.string().max(500).optional(),
  createdAt: z.date(),
});

export const CreateBlockSchema = BlockSchema.omit({ 
  id: true, 
  createdAt: true 
});

export type Block = z.infer<typeof BlockSchema>;
export type CreateBlock = z.infer<typeof CreateBlockSchema>;

// Report Types
export const ReportSchema = z.object({
  id: z.string().uuid(),
  reporterId: z.string().uuid(),
  reportedUserId: z.string().uuid(),
  reason: z.enum(['inappropriate', 'spam', 'fake', 'harassment', 'other']),
  description: z.string().max(1000).optional(),
  status: z.enum(['pending', 'reviewed', 'resolved', 'dismissed']).default('pending'),
  createdAt: z.date(),
  resolvedAt: z.date().optional(),
});

export const CreateReportSchema = ReportSchema.omit({ 
  id: true, 
  createdAt: true,
  status: true,
  resolvedAt: true
});

export type Report = z.infer<typeof ReportSchema>;
export type CreateReport = z.infer<typeof CreateReportSchema>;

// API Response Types
export const ApiResponseSchema = <T extends z.ZodTypeAny>(dataSchema: T) =>
  z.object({
    success: z.boolean(),
    data: dataSchema.optional(),
    error: z.string().optional(),
    message: z.string().optional(),
  });

export type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
};

// Location Types
export const LocationSchema = z.object({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  accuracy: z.number().min(0).optional(),
});

export type Location = z.infer<typeof LocationSchema>;

// Venue Search Types
export const VenueSearchSchema = z.object({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  radius: z.number().min(100).max(10000).default(1000), // meters
  category: z.enum(['bar', 'restaurant', 'cafe', 'club', 'gym', 'other']).optional(),
});

export type VenueSearch = z.infer<typeof VenueSearchSchema>;

// User Ranking Types
export const UserRankingSchema = z.object({
  userId: z.string().uuid(),
  score: z.number().min(0),
  distance: z.number().min(0),
  sharedInterests: z.number().min(0),
  profileCompletion: z.number().min(0).max(100),
});

export type UserRanking = z.infer<typeof UserRankingSchema>;

// Realtime Event Types
export const RealtimeEventSchema = z.object({
  type: z.enum(['checkin', 'checkout', 'wave', 'match', 'message']),
  data: z.any(),
  timestamp: z.date(),
});

export type RealtimeEvent = z.infer<typeof RealtimeEventSchema>;

// Export all schemas
export const schemas = {
  User: UserSchema,
  CreateUser: CreateUserSchema,
  UpdateUser: UpdateUserSchema,
  Venue: VenueSchema,
  CreateVenue: CreateVenueSchema,
  CheckIn: CheckInSchema,
  CreateCheckIn: CreateCheckInSchema,
  Wave: WaveSchema,
  CreateWave: CreateWaveSchema,
  Match: MatchSchema,
  Message: MessageSchema,
  CreateMessage: CreateMessageSchema,
  Block: BlockSchema,
  CreateBlock: CreateBlockSchema,
  Report: ReportSchema,
  CreateReport: CreateReportSchema,
  Location: LocationSchema,
  VenueSearch: VenueSearchSchema,
  UserRanking: UserRankingSchema,
  RealtimeEvent: RealtimeEventSchema,
};
