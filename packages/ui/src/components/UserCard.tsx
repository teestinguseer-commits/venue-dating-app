import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { User } from '@venue-dating/types';
import { colors, typography, spacing, borderRadius, shadows } from '../theme';
import { Button } from './Button';

const { width } = Dimensions.get('window');

export interface UserCardProps {
  user: User;
  distance?: number;
  sharedInterests?: number;
  onPress?: () => void;
  onWave?: () => void;
  onBlock?: () => void;
  onReport?: () => void;
  showActions?: boolean;
  variant?: 'compact' | 'detailed' | 'match';
}

export const UserCard: React.FC<UserCardProps> = ({
  user,
  distance,
  sharedInterests = 0,
  onPress,
  onWave,
  onBlock,
  onReport,
  showActions = true,
  variant = 'detailed',
}) => {
  const getAge = (birthDate?: Date) => {
    if (!birthDate) return null;
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  const age = getAge(user.birthDate);
  const isCompact = variant === 'compact';
  const isMatch = variant === 'match';

  return (
    <TouchableOpacity
      style={[
        styles.container,
        styles[variant],
        onPress && styles.pressable,
      ]}
      onPress={onPress}
      activeOpacity={onPress ? 0.9 : 1}
    >
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          {user.avatar ? (
            <Image source={{ uri: user.avatar }} style={styles.avatar} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarText}>
                {user.displayName.charAt(0).toUpperCase()}
              </Text>
            </View>
          )}
          {isMatch && (
            <View style={styles.matchBadge}>
              <Text style={styles.matchText}>💕</Text>
            </View>
          )}
        </View>
        
        <View style={styles.userInfo}>
          <Text style={styles.displayName} numberOfLines={1}>
            {user.displayName}
            {age && <Text style={styles.age}> • {age}</Text>}
          </Text>
          
          {!isCompact && user.bio && (
            <Text style={styles.bio} numberOfLines={2}>
              {user.bio}
            </Text>
          )}
          
          {!isCompact && user.interests && user.interests.length > 0 && (
            <View style={styles.interestsContainer}>
              {user.interests.slice(0, 3).map((interest, index) => (
                <View key={index} style={styles.interestTag}>
                  <Text style={styles.interestText}>{interest}</Text>
                </View>
              ))}
              {user.interests.length > 3 && (
                <Text style={styles.moreInterests}>
                  +{user.interests.length - 3} more
                </Text>
              )}
            </View>
          )}
        </View>
      </View>

      {!isCompact && (
        <View style={styles.metrics}>
          {distance !== undefined && (
            <View style={styles.metric}>
              <Text style={styles.metricLabel}>Distance</Text>
              <Text style={styles.metricValue}>
                {distance < 1000 ? `${Math.round(distance)}m` : `${(distance / 1000).toFixed(1)}km`}
              </Text>
            </View>
          )}
          
          {sharedInterests > 0 && (
            <View style={styles.metric}>
              <Text style={styles.metricLabel}>Shared</Text>
              <Text style={styles.metricValue}>{sharedInterests} interests</Text>
            </View>
          )}
        </View>
      )}

      {showActions && !isCompact && (
        <View style={styles.actions}>
          <Button
            variant="primary"
            size="sm"
            onPress={onWave}
            style={styles.waveButton}
            fullWidth
          >
            👋 Wave
          </Button>
          
          <View style={styles.secondaryActions}>
            <Button
              variant="ghost"
              size="sm"
              onPress={onBlock}
              style={styles.actionButton}
            >
              Block
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onPress={onReport}
              style={styles.actionButton}
            >
              Report
            </Button>
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background.primary,
    borderRadius: borderRadius.lg,
    ...shadows.base,
    borderWidth: 1,
    borderColor: colors.border.light,
  },
  
  // Variants
  compact: {
    padding: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailed: {
    padding: spacing.md,
  },
  match: {
    padding: spacing.md,
    borderColor: colors.secondary[400],
    borderWidth: 2,
  },
  
  // States
  pressable: {
    ...shadows.lg,
  },
  
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  
  avatarContainer: {
    position: 'relative',
    marginRight: spacing.md,
  },
  
  avatar: {
    width: 60,
    height: 60,
    borderRadius: borderRadius.full,
  },
  
  avatarPlaceholder: {
    width: 60,
    height: 60,
    borderRadius: borderRadius.full,
    backgroundColor: colors.primary[200],
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  avatarText: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary[700],
  },
  
  matchBadge: {
    position: 'absolute',
    bottom: -5,
    right: -5,
    backgroundColor: colors.secondary[500],
    borderRadius: borderRadius.full,
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.sm,
  },
  
  matchText: {
    fontSize: typography.fontSize.sm,
  },
  
  userInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  
  displayName: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  
  age: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.normal,
    color: colors.text.secondary,
  },
  
  bio: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
    lineHeight: typography.lineHeight.normal,
    marginBottom: spacing.sm,
  },
  
  interestsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  
  interestTag: {
    backgroundColor: colors.primary[100],
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    marginRight: spacing.xs,
    marginBottom: spacing.xs,
  },
  
  interestText: {
    fontSize: typography.fontSize.xs,
    color: colors.primary[700],
    fontWeight: typography.fontWeight.medium,
  },
  
  moreInterests: {
    fontSize: typography.fontSize.xs,
    color: colors.text.tertiary,
    marginLeft: spacing.xs,
  },
  
  metrics: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  
  metric: {
    alignItems: 'center',
  },
  
  metricLabel: {
    fontSize: typography.fontSize.xs,
    color: colors.text.tertiary,
    marginBottom: spacing.xs,
  },
  
  metricValue: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text.primary,
  },
  
  actions: {
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  
  waveButton: {
    marginBottom: spacing.sm,
  },
  
  secondaryActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  
  actionButton: {
    flex: 1,
    marginHorizontal: spacing.xs,
  },
});
