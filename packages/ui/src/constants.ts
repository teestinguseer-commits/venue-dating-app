export const APP_CONSTANTS = {
  // App Info
  APP_NAME: 'VenueMatch',
  APP_VERSION: '1.0.0',
  
  // Check-in Settings
  CHECK_IN_DURATION: 60 * 60 * 1000, // 60 minutes in milliseconds
  HEARTBEAT_INTERVAL: 2 * 60 * 1000, // 2 minutes in milliseconds
  MAX_CHECK_IN_RADIUS: 100, // meters
  
  // Venue Search
  DEFAULT_SEARCH_RADIUS: 1000, // meters
  MAX_SEARCH_RADIUS: 10000, // meters
  
  // User Limits
  MAX_INTERESTS: 10,
  MAX_BIO_LENGTH: 500,
  MAX_DISPLAY_NAME_LENGTH: 50,
  
  // Chat Settings
  MAX_MESSAGE_LENGTH: 1000,
  CHAT_EXPIRY_AFTER_CHECKOUT: 24 * 60 * 60 * 1000, // 24 hours
  
  // Safety Settings
  MAX_REPORT_REASON_LENGTH: 1000,
  MAX_BLOCK_REASON_LENGTH: 500,
  
  // UI Settings
  ANIMATION_DURATION: 300,
  TOAST_DURATION: 3000,
  DEBOUNCE_DELAY: 300,
  
  // Map Settings
  DEFAULT_MAP_ZOOM: 15,
  VENUE_CLUSTER_RADIUS: 50,
  
  // Pagination
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
};

export const VENUE_CATEGORIES = {
  BAR: 'bar',
  RESTAURANT: 'restaurant',
  CAFE: 'cafe',
  CLUB: 'club',
  GYM: 'gym',
  OTHER: 'other',
} as const;

export const GENDER_OPTIONS = {
  MALE: 'male',
  FEMALE: 'female',
  NON_BINARY: 'non-binary',
  PREFER_NOT_TO_SAY: 'prefer-not-to-say',
} as const;

export const REPORT_REASONS = {
  INAPPROPRIATE: 'inappropriate',
  SPAM: 'spam',
  FAKE: 'fake',
  HARASSMENT: 'harassment',
  OTHER: 'other',
} as const;

export const REPORT_STATUSES = {
  PENDING: 'pending',
  REVIEWED: 'reviewed',
  RESOLVED: 'resolved',
  DISMISSED: 'dismissed',
} as const;

export const MESSAGE_TYPES = {
  TEXT: 'text',
  IMAGE: 'image',
  LOCATION: 'location',
} as const;

export const NOTIFICATION_TYPES = {
  WAVE_RECEIVED: 'wave_received',
  MATCH_MADE: 'match_made',
  NEW_MESSAGE: 'new_message',
  CHECK_IN_REMINDER: 'check_in_reminder',
  VENUE_UPDATE: 'venue_update',
} as const;

export const ERROR_MESSAGES = {
  LOCATION_PERMISSION_DENIED: 'Location permission is required to find nearby venues',
  NETWORK_ERROR: 'Network error. Please check your connection',
  UNAUTHORIZED: 'Please sign in to continue',
  FORBIDDEN: 'You don\'t have permission to perform this action',
  NOT_FOUND: 'The requested resource was not found',
  VALIDATION_ERROR: 'Please check your input and try again',
  SERVER_ERROR: 'Something went wrong. Please try again later',
  CHECK_IN_FAILED: 'Failed to check in. Please try again',
  WAVE_FAILED: 'Failed to send wave. Please try again',
  MATCH_FAILED: 'Failed to create match. Please try again',
};

export const SUCCESS_MESSAGES = {
  CHECK_IN_SUCCESS: 'Successfully checked in!',
  WAVE_SENT: 'Wave sent successfully!',
  MATCH_MADE: 'It\'s a match! 🎉',
  MESSAGE_SENT: 'Message sent!',
  PROFILE_UPDATED: 'Profile updated successfully!',
  BLOCKED_USER: 'User blocked successfully',
  REPORTED_USER: 'User reported successfully',
  LOGOUT_SUCCESS: 'Logged out successfully',
};

export const VALIDATION_RULES = {
  EMAIL: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: 'Please enter a valid email address',
  },
  PHONE: {
    pattern: /^\+?[\d\s\-\(\)]+$/,
    message: 'Please enter a valid phone number',
  },
  PASSWORD: {
    minLength: 8,
    pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
    message: 'Password must be at least 8 characters with uppercase, lowercase, and number',
  },
  DISPLAY_NAME: {
    minLength: 2,
    maxLength: 50,
    pattern: /^[a-zA-Z0-9\s\-_]+$/,
    message: 'Display name must be 2-50 characters, letters, numbers, spaces, hyphens, and underscores only',
  },
};

export const STORAGE_KEYS = {
  USER_TOKEN: 'user_token',
  USER_PROFILE: 'user_profile',
  APP_SETTINGS: 'app_settings',
  NOTIFICATION_SETTINGS: 'notification_settings',
  LOCATION_HISTORY: 'location_history',
  RECENT_VENUES: 'recent_venues',
  CHAT_HISTORY: 'chat_history',
  THEME_PREFERENCE: 'theme_preference',
};

export const API_ENDPOINTS = {
  AUTH: {
    SIGN_IN: '/api/auth/signin',
    SIGN_UP: '/api/auth/signup',
    SIGN_OUT: '/api/auth/signout',
    REFRESH: '/api/auth/refresh',
    VERIFY: '/api/auth/verify',
  },
  USER: {
    PROFILE: '/api/user/profile',
    UPDATE: '/api/user/update',
    DELETE: '/api/user/delete',
    AVATAR: '/api/user/avatar',
  },
  VENUE: {
    LIST: '/api/venues',
    DETAILS: '/api/venues/:id',
    NEARBY: '/api/venues/nearby',
    CHECK_IN: '/api/venues/:id/checkin',
    CHECK_OUT: '/api/venues/:id/checkout',
    PEOPLE: '/api/venues/:id/people',
  },
  WAVE: {
    SEND: '/api/waves',
    LIST: '/api/waves',
    MARK_READ: '/api/waves/:id/read',
  },
  MATCH: {
    LIST: '/api/matches',
    DETAILS: '/api/matches/:id',
  },
  MESSAGE: {
    SEND: '/api/messages',
    LIST: '/api/matches/:matchId/messages',
    MARK_READ: '/api/messages/:id/read',
  },
  SAFETY: {
    BLOCK: '/api/safety/block',
    REPORT: '/api/safety/report',
    BLOCKS: '/api/safety/blocks',
    REPORTS: '/api/safety/reports',
  },
};

export const MAP_SETTINGS = {
  DEFAULT_CENTER: {
    latitude: 37.7749,
    longitude: -122.4194,
  },
  DEFAULT_DELTA: {
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  },
  VENUE_MARKER_SIZE: 40,
  USER_MARKER_SIZE: 30,
  CLUSTER_RADIUS: 50,
  ANIMATION_DURATION: 1000,
};

export const ANIMATION_CONFIGS = {
  FADE_IN: {
    duration: 300,
    useNativeDriver: true,
  },
  SLIDE_UP: {
    duration: 300,
    useNativeDriver: true,
  },
  SCALE: {
    duration: 200,
    useNativeDriver: true,
  },
  BOUNCE: {
    duration: 600,
    useNativeDriver: true,
  },
};
