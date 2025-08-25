export { PrismaClient } from '@prisma/client';
export * from '@venue-dating/types';

import { PrismaClient } from '@prisma/client';

// Create a global Prisma client instance
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

// Database utilities
export const db = {
  user: prisma.user,
  venue: prisma.venue,
  checkIn: prisma.checkIn,
  wave: prisma.wave,
  match: prisma.match,
  message: prisma.message,
  block: prisma.block,
  report: prisma.report,
  venueQRCode: prisma.venueQRCode,
};

// Helper functions
export async function getUsersInVenue(venueId: string) {
  return prisma.checkIn.findMany({
    where: {
      venueId,
      isActive: true,
      expiresAt: {
        gt: new Date(),
      },
    },
    include: {
      user: {
        select: {
          id: true,
          displayName: true,
          avatar: true,
          bio: true,
          interests: true,
          lastActiveAt: true,
        },
      },
    },
    orderBy: {
      lastHeartbeat: 'desc',
    },
  });
}

export async function getNearbyVenues(
  latitude: number,
  longitude: number,
  radius: number = 1000
) {
  // Simple distance calculation (in production, use PostGIS or similar)
  const venues = await prisma.venue.findMany({
    where: {
      isActive: true,
    },
  });

  return venues.filter((venue) => {
    const distance = calculateDistance(
      latitude,
      longitude,
      venue.latitude,
      venue.longitude
    );
    return distance <= radius;
  });
}

export async function getActiveMatches(userId: string) {
  return prisma.match.findMany({
    where: {
      isActive: true,
      OR: [
        { user1Id: userId },
        { user2Id: userId },
      ],
    },
    include: {
      user1: {
        select: {
          id: true,
          displayName: true,
          avatar: true,
        },
      },
      user2: {
        select: {
          id: true,
          displayName: true,
          avatar: true,
        },
      },
      venue: {
        select: {
          id: true,
          name: true,
        },
      },
      messages: {
        orderBy: {
          createdAt: 'desc',
        },
        take: 1,
      },
    },
    orderBy: {
      matchedAt: 'desc',
    },
  });
}

export async function createOrUpdateCheckIn(
  userId: string,
  venueId: string,
  latitude: number,
  longitude: number
) {
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 60 minutes

  return prisma.checkIn.upsert({
    where: {
      userId_venueId: {
        userId,
        venueId,
      },
    },
    update: {
      latitude,
      longitude,
      expiresAt,
      lastHeartbeat: new Date(),
      isActive: true,
    },
    create: {
      userId,
      venueId,
      latitude,
      longitude,
      expiresAt,
      lastHeartbeat: new Date(),
      isActive: true,
    },
  });
}

// Utility function to calculate distance between two points
function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371e3; // Earth's radius in meters
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
}
