import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Venue } from '@venue-dating/types';
import { colors, typography, spacing, borderRadius, shadows } from '../theme';
import { Button } from './Button';

const { width } = Dimensions.get('window');

export interface VenueCardProps {
  venue: Venue;
  distance?: number;
  peopleCount?: number;
  isCheckedIn?: boolean;
  onPress?: () => void;
  onCheckIn?: () => void;
  onCheckOut?: () => void;
  showActions?: boolean;
  variant?: 'compact' | 'detailed' | 'featured';
}

export const VenueCard: React.FC<VenueCardProps> = ({
  venue,
  distance,
  peopleCount = 0,
  isCheckedIn = false,
  onPress,
  onCheckIn,
  onCheckOut,
  showActions = true,
  variant = 'detailed',
}) => {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'bar':
        return '🍺';
      case 'restaurant':
        return '🍽️';
      case 'cafe':
        return '☕';
      case 'club':
        return '🎵';
      case 'gym':
        return '💪';
      default:
        return '📍';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'bar':
        return colors.accent.gold;
      case 'restaurant':
        return colors.accent.orange;
      case 'cafe':
        return colors.accent.teal;
      case 'club':
        return colors.accent.purple;
      case 'gym':
        return colors.success[500];
      default:
        return colors.neutral[500];
    }
  };

  const isCompact = variant === 'compact';
  const isFeatured = variant === 'featured';

  return (
    <TouchableOpacity
      style={[
        styles.container,
        styles[variant],
        onPress && styles.pressable,
        isCheckedIn && styles.checkedIn,
      ]}
      onPress={onPress}
      activeOpacity={onPress ? 0.9 : 1}
    >
      <View style={styles.imageContainer}>
        {venue.images && venue.images.length > 0 ? (
          <Image source={{ uri: venue.images[0] }} style={styles.image} />
        ) : (
          <View style={[styles.imagePlaceholder, { backgroundColor: getCategoryColor(venue.category) }]}>
            <Text style={styles.imagePlaceholderText}>
              {getCategoryIcon(venue.category)}
            </Text>
          </View>
        )}
        
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>
            {getCategoryIcon(venue.category)} {venue.category}
          </Text>
        </View>
        
        {isCheckedIn && (
          <View style={styles.checkedInBadge}>
            <Text style={styles.checkedInText}>✓ Checked In</Text>
          </View>
        )}
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.name} numberOfLines={1}>
            {venue.name}
          </Text>
          
          {!isCompact && venue.description && (
            <Text style={styles.description} numberOfLines={2}>
              {venue.description}
            </Text>
          )}
        </View>

        <View style={styles.details}>
          <View style={styles.detailRow}>
            <Text style={styles.address} numberOfLines={1}>
              📍 {venue.address}
            </Text>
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
              
              <View style={styles.metric}>
                <Text style={styles.metricLabel}>People</Text>
                <Text style={styles.metricValue}>
                  {peopleCount} {peopleCount === 1 ? 'person' : 'people'}
                </Text>
              </View>
              
              <View style={styles.metric}>
                <Text style={styles.metricLabel}>Radius</Text>
                <Text style={styles.metricValue}>{venue.checkInRadius}m</Text>
              </View>
            </View>
          )}
        </View>

        {showActions && !isCompact && (
          <View style={styles.actions}>
            {isCheckedIn ? (
              <Button
                variant="outline"
                size="sm"
                onPress={onCheckOut}
                style={styles.checkOutButton}
                fullWidth
              >
                Check Out
              </Button>
            ) : (
              <Button
                variant="primary"
                size="sm"
                onPress={onCheckIn}
                style={styles.checkInButton}
                fullWidth
              >
                Check In
              </Button>
            )}
          </View>
        )}
      </View>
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
    overflow: 'hidden',
  },
  
  // Variants
  compact: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.sm,
  },
  detailed: {
    padding: 0,
  },
  featured: {
    padding: 0,
    borderColor: colors.primary[400],
    borderWidth: 2,
  },
  
  // States
  pressable: {
    ...shadows.lg,
  },
  checkedIn: {
    borderColor: colors.success[400],
    borderWidth: 2,
  },
  
  imageContainer: {
    position: 'relative',
  },
  
  image: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  
  imagePlaceholder: {
    width: '100%',
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  imagePlaceholderText: {
    fontSize: 48,
  },
  
  categoryBadge: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    backgroundColor: colors.background.primary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    ...shadows.sm,
  },
  
  categoryText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.medium,
    color: colors.text.primary,
  },
  
  checkedInBadge: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    backgroundColor: colors.success[500],
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    ...shadows.sm,
  },
  
  checkedInText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.medium,
    color: colors.text.inverse,
  },
  
  content: {
    padding: spacing.md,
  },
  
  header: {
    marginBottom: spacing.sm,
  },
  
  name: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  
  description: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
    lineHeight: typography.lineHeight.normal,
  },
  
  details: {
    marginBottom: spacing.md,
  },
  
  detailRow: {
    marginBottom: spacing.xs,
  },
  
  address: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
  },
  
  metrics: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: spacing.sm,
    paddingTop: spacing.sm,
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
    marginTop: spacing.sm,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  
  checkInButton: {
    backgroundColor: colors.success[600],
  },
  
  checkOutButton: {
    borderColor: colors.error[400],
  },
});
