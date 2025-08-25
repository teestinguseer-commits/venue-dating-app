import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography, spacing, borderRadius } from '@venue-dating/ui/theme';
import { VenueCard } from '@venue-dating/ui/components/VenueCard';
import { Card } from '@venue-dating/ui/components/Card';
import { Venue } from '@venue-dating/types';

export default function VenuesScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [venues] = useState<Venue[]>([
    {
      id: '1',
      name: 'The Blue Bar',
      description: 'A cozy neighborhood bar with craft cocktails and live music on weekends',
      address: '123 Main St, Downtown',
      latitude: 37.7749,
      longitude: -122.4194,
      geohash: 'abc123',
      category: 'bar',
      images: [],
      ownerId: 'owner1',
      isActive: true,
      checkInRadius: 100,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '2',
      name: 'Café Luna',
      description: 'Artisanal coffee and pastries in a charming, sunlit space',
      address: '456 Oak Ave, Midtown',
      latitude: 37.7849,
      longitude: -122.4094,
      geohash: 'def456',
      category: 'cafe',
      images: [],
      ownerId: 'owner2',
      isActive: true,
      checkInRadius: 80,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '3',
      name: 'Club Pulse',
      description: 'Electronic dance music venue with state-of-the-art sound system',
      address: '789 Pine St, Entertainment District',
      latitude: 37.7649,
      longitude: -122.4294,
      geohash: 'ghi789',
      category: 'club',
      images: [],
      ownerId: 'owner3',
      isActive: true,
      checkInRadius: 120,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '4',
      name: 'Fitness First Gym',
      description: '24/7 fitness center with modern equipment and group classes',
      address: '321 Elm St, Fitness District',
      latitude: 37.7549,
      longitude: -122.4394,
      geohash: 'jkl012',
      category: 'gym',
      images: [],
      ownerId: 'owner4',
      isActive: true,
      checkInRadius: 150,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '5',
      name: 'Bella Vista Restaurant',
      description: 'Italian fine dining with romantic atmosphere and wine pairings',
      address: '654 Maple Dr, Gourmet Quarter',
      latitude: 37.7949,
      longitude: -122.3994,
      geohash: 'mno345',
      category: 'restaurant',
      images: [],
      ownerId: 'owner5',
      isActive: true,
      checkInRadius: 90,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]);

  const categories = [
    { key: 'all', label: 'All', icon: 'grid-outline' },
    { key: 'bar', label: 'Bars', icon: 'wine-outline' },
    { key: 'restaurant', label: 'Restaurants', icon: 'restaurant-outline' },
    { key: 'cafe', label: 'Cafés', icon: 'cafe-outline' },
    { key: 'club', label: 'Clubs', icon: 'musical-notes-outline' },
    { key: 'gym', label: 'Gyms', icon: 'fitness-outline' },
  ];

  const filteredVenues = venues.filter((venue) => {
    const matchesSearch = venue.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         venue.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         venue.address.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = !selectedCategory || selectedCategory === 'all' || venue.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const handleVenuePress = (venue: Venue) => {
    // Navigate to venue details
    Alert.alert('Venue Details', `Navigate to ${venue.name} details`);
  };

  const handleCheckIn = async (venue: Venue) => {
    try {
      // Mock check-in - replace with actual API call
      Alert.alert('Success', `Checked in to ${venue.name}!`);
      // Update UI to show checked-in state
    } catch (error) {
      Alert.alert('Error', 'Failed to check in. Please try again.');
    }
  };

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

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Venues</Text>
        <Text style={styles.subtitle}>Discover amazing places nearby</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Ionicons name="search-outline" size={20} color={colors.text.tertiary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search venues..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={colors.text.tertiary}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color={colors.text.tertiary} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Category Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}
        contentContainerStyle={styles.categoriesContent}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category.key}
            style={[
              styles.categoryButton,
              selectedCategory === category.key && styles.categoryButtonActive,
            ]}
            onPress={() => setSelectedCategory(category.key === 'all' ? null : category.key)}
          >
            <Ionicons
              name={category.icon as any}
              size={20}
              color={selectedCategory === category.key ? colors.text.inverse : colors.text.primary}
            />
            <Text
              style={[
                styles.categoryLabel,
                selectedCategory === category.key && styles.categoryLabelActive,
              ]}
            >
              {category.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Venues List */}
      <ScrollView style={styles.content}>
        {filteredVenues.length > 0 ? (
          filteredVenues.map((venue) => (
            <VenueCard
              key={venue.id}
              venue={venue}
              distance={Math.floor(Math.random() * 500) + 100}
              peopleCount={Math.floor(Math.random() * 25)}
              onPress={() => handleVenuePress(venue)}
              onCheckIn={() => handleCheckIn(venue)}
              variant="detailed"
              style={styles.venueCard}
            />
          ))
        ) : (
          <Card variant="flat" style={styles.emptyState}>
            <Ionicons name="search-outline" size={64} color={colors.text.tertiary} />
            <Text style={styles.emptyStateTitle}>No Venues Found</Text>
            <Text style={styles.emptyStateText}>
              Try adjusting your search or category filter to find more venues.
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
  
  searchContainer: {
    padding: spacing.md,
    backgroundColor: colors.background.primary,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  
  searchInput: {
    flex: 1,
    marginLeft: spacing.sm,
    fontSize: typography.fontSize.base,
    color: colors.text.primary,
  },
  
  categoriesContainer: {
    backgroundColor: colors.background.primary,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  
  categoriesContent: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background.secondary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    marginRight: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border.light,
  },
  
  categoryButtonActive: {
    backgroundColor: colors.primary[600],
    borderColor: colors.primary[600],
  },
  
  categoryLabel: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: colors.text.primary,
    marginLeft: spacing.xs,
  },
  
  categoryLabelActive: {
    color: colors.text.inverse,
  },
  
  content: {
    flex: 1,
  },
  
  venueCard: {
    margin: spacing.md,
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
