import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography, spacing, borderRadius } from '@venue-dating/ui/theme';
import { UserCard } from '@venue-dating/ui/components/UserCard';
import { Card } from '@venue-dating/ui/components/Card';
import { User } from '@venue-dating/types';

export default function MatchesScreen() {
  const [matches] = useState([
    {
      id: '1',
      user: {
        id: 'user1',
        displayName: 'Sarah Chen',
        bio: 'Coffee enthusiast and book lover. Always looking for new cafes to explore!',
        interests: ['Coffee', 'Books', 'Travel', 'Photography'],
        avatar: null,
        email: 'sarah@example.com',
        phone: '+1234567890',
        birthDate: new Date('1995-03-15'),
        gender: 'female',
        createdAt: new Date(),
        updatedAt: new Date(),
        lastActiveAt: new Date(),
      },
      venue: 'The Blue Bar',
      matchedAt: new Date('2024-01-15'),
      lastMessage: 'Hey! I loved that cocktail you recommended!',
      unreadCount: 2,
    },
    {
      id: '2',
      user: {
        id: 'user2',
        displayName: 'Mike Rodriguez',
        bio: 'Music producer and vinyl collector. Let\'s talk about the latest indie releases!',
        interests: ['Music', 'Vinyl', 'Art', 'Craft Beer'],
        avatar: null,
        email: 'mike@example.com',
        phone: '+1234567891',
        birthDate: new Date('1992-07-22'),
        gender: 'male',
        createdAt: new Date(),
        updatedAt: new Date(),
        lastActiveAt: new Date(),
      },
      venue: 'Club Pulse',
      matchedAt: new Date('2024-01-12'),
      lastMessage: 'That DJ set was incredible!',
      unreadCount: 0,
    },
    {
      id: '3',
      user: {
        id: 'user3',
        displayName: 'Emma Thompson',
        bio: 'Yoga instructor and wellness advocate. Finding balance in life and love.',
        interests: ['Yoga', 'Wellness', 'Meditation', 'Healthy Food'],
        avatar: null,
        email: 'emma@example.com',
        phone: '+1234567892',
        birthDate: new Date('1990-11-08'),
        gender: 'female',
        createdAt: new Date(),
        updatedAt: new Date(),
        lastActiveAt: new Date(),
      },
      venue: 'Café Luna',
      matchedAt: new Date('2024-01-10'),
      lastMessage: 'The matcha latte here is amazing!',
      unreadCount: 1,
    },
  ]);

  const handleMatchPress = (match: any) => {
    // Navigate to chat screen
    Alert.alert('Open Chat', `Open chat with ${match.user.displayName}`);
  };

  const handleUnmatch = (match: any) => {
    Alert.alert(
      'Unmatch',
      `Are you sure you want to unmatch with ${match.user.displayName}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Unmatch', style: 'destructive', onPress: () => {
          // Handle unmatch
          Alert.alert('Unmatched', `Unmatched with ${match.user.displayName}`);
        }},
      ]
    );
  };

  const getMatchDuration = (matchedAt: Date) => {
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - matchedAt.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Today';
    if (diffDays === 2) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Matches</Text>
        <Text style={styles.subtitle}>
          {matches.length} {matches.length === 1 ? 'match' : 'matches'} found
        </Text>
      </View>

      <ScrollView style={styles.content}>
        {matches.length > 0 ? (
          matches.map((match) => (
            <Card key={match.id} variant="elevated" style={styles.matchCard}>
              <View style={styles.matchHeader}>
                <View style={styles.matchInfo}>
                  <Text style={styles.venueName}>{match.venue}</Text>
                  <Text style={styles.matchDate}>
                    Matched {getMatchDuration(match.matchedAt)}
                  </Text>
                </View>
                
                <TouchableOpacity
                  onPress={() => handleUnmatch(match)}
                  style={styles.unmatchButton}
                >
                  <Ionicons name="close-circle-outline" size={24} color={colors.error[500]} />
                </TouchableOpacity>
              </View>

              <UserCard
                user={match.user}
                variant="compact"
                showActions={false}
                style={styles.userCard}
              />

              <View style={styles.chatPreview}>
                <Text style={styles.lastMessage} numberOfLines={2}>
                  {match.lastMessage}
                </Text>
                
                <View style={styles.chatActions}>
                  {match.unreadCount > 0 && (
                    <View style={styles.unreadBadge}>
                      <Text style={styles.unreadCount}>{match.unreadCount}</Text>
                    </View>
                  )}
                  
                  <TouchableOpacity
                    onPress={() => handleMatchPress(match)}
                    style={styles.chatButton}
                  >
                    <Ionicons name="chatbubble-outline" size={20} color={colors.primary[600]} />
                    <Text style={styles.chatButtonText}>Chat</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Card>
          ))
        ) : (
          <Card variant="flat" style={styles.emptyState}>
            <Ionicons name="heart-outline" size={64} color={colors.text.tertiary} />
            <Text style={styles.emptyStateTitle}>No Matches Yet</Text>
            <Text style={styles.emptyStateText}>
              Start checking in to venues and sending waves to discover new connections!
            </Text>
          </Card>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.secondary,
  },
  
  header: {
    padding: spacing.lg,
    backgroundColor: colors.background.primary,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  
  title: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  
  subtitle: {
    fontSize: typography.fontSize.base,
    color: colors.text.secondary,
  },
  
  content: {
    flex: 1,
  },
  
  matchCard: {
    margin: spacing.md,
    padding: spacing.lg,
  },
  
  matchHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  
  matchInfo: {
    flex: 1,
  },
  
  venueName: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.primary[600],
    marginBottom: spacing.xs,
  },
  
  matchDate: {
    fontSize: typography.fontSize.sm,
    color: colors.text.tertiary,
  },
  
  unmatchButton: {
    padding: spacing.xs,
  },
  
  userCard: {
    marginBottom: spacing.md,
  },
  
  chatPreview: {
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
    paddingTop: spacing.md,
  },
  
  lastMessage: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
    marginBottom: spacing.md,
    fontStyle: 'italic',
  },
  
  chatActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  
  unreadBadge: {
    backgroundColor: colors.secondary[500],
    borderRadius: borderRadius.full,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xs,
  },
  
  unreadCount: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    color: colors.text.inverse,
  },
  
  chatButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary[50],
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
  },
  
  chatButtonText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: colors.primary[600],
    marginLeft: spacing.xs,
  },
  
  emptyState: {
    margin: spacing.xl,
    padding: spacing['2xl'],
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  emptyStateTitle: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  
  emptyStateText: {
    fontSize: typography.fontSize.base,
    color: colors.text.secondary,
    textAlign: 'center',
    lineHeight: typography.lineHeight.normal,
  },
});
