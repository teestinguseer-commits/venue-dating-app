import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ScrollView,
  RefreshControl,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { colors, typography, spacing, borderRadius, shadows } from '@venue-dating/ui/theme';
import { Button } from '@venue-dating/ui/components/Button';
import { VenueCard } from '@venue-dating/ui/components/VenueCard';
import { UserCard } from '@venue-dating/ui/components/UserCard';
import { Card } from '@venue-dating/ui/components/Card';
import { Venue, User } from '@venue-dating/types';

const { width, height } = Dimensions.get('window');

export default function HomeScreen() {
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [nearbyVenues, setNearbyVenues] = useState<Venue[]>([]);
  const [peopleInVenues, setPeopleInVenues] = useState<User[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedVenue, setSelectedVenue] = useState<Venue | null>(null);

  useEffect(() => {
    requestLocationPermission();
  }, []);

  const requestLocationPermission = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const currentLocation = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
        });
        setLocation(currentLocation);
        fetchNearbyVenues(currentLocation.coords);
      } else {
        Alert.alert(
          'Location Permission Required',
          'VenueMatch needs access to your location to find nearby venues.'
        );
      }
    } catch (error) {
      console.error('Error getting location:', error);
    }
  };

  const fetchNearbyVenues = async (coords: { latitude: number; longitude: number }) => {
    try {
      // Mock data for now - replace with actual API call
      const mockVenues: Venue[] = [
        {
          id: '1',
          name: 'The Blue Bar',
          description: 'A cozy neighborhood bar with craft cocktails',
          address: '123 Main St, Downtown',
          latitude: coords.latitude + 0.001,
          longitude: coords.longitude + 0.001,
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
          description: 'Artisanal coffee and pastries',
          address: '456 Oak Ave, Midtown',
          latitude: coords.latitude - 0.001,
          longitude: coords.longitude - 0.001,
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
          description: 'Electronic dance music venue',
          address: '789 Pine St, Entertainment District',
          latitude: coords.latitude + 0.002,
          longitude: coords.longitude - 0.002,
          geohash: 'ghi789',
          category: 'club',
          images: [],
          ownerId: 'owner3',
          isActive: true,
          checkInRadius: 120,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];
      
      setNearbyVenues(mockVenues);
    } catch (error) {
      console.error('Error fetching venues:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    if (location) {
      await fetchNearbyVenues(location.coords);
    }
    setRefreshing(false);
  };

  const handleVenuePress = (venue: Venue) => {
    setSelectedVenue(venue);
    // Navigate to venue details or show modal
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

  const handleWave = (user: User) => {
    Alert.alert('Wave Sent!', `You waved at ${user.displayName}`);
  };

  if (!location) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Ionicons name="location-outline" size={64} color={colors.primary[400]} />
          <Text style={styles.loadingText}>Getting your location...</Text>
          <Button onPress={requestLocationPermission} style={styles.retryButton}>
            Retry
          </Button>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Discover</Text>
        <Text style={styles.subtitle}>Find venues and people nearby</Text>
      </View>

      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Map Section */}
        <Card variant="elevated" style={styles.mapCard}>
          <MapView
            provider={PROVIDER_GOOGLE}
            style={styles.map}
            initialRegion={{
              latitude: location.coords.latitude,
              longitude: location.coords.longitude,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            }}
            showsUserLocation
            showsMyLocationButton
          >
            {/* User location marker */}
            <Marker
              coordinate={{
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
              }}
              title="You are here"
              description="Your current location"
              pinColor={colors.primary[600]}
            />
            
            {/* Venue markers */}
            {nearbyVenues.map((venue) => (
              <Marker
                key={venue.id}
                coordinate={{
                  latitude: venue.latitude,
                  longitude: venue.longitude,
                }}
                title={venue.name}
                description={venue.description || venue.category}
                onPress={() => handleVenuePress(venue)}
              />
            ))}
          </MapView>
        </Card>

        {/* Nearby Venues Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nearby Venues</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {nearbyVenues.map((venue) => (
              <View key={venue.id} style={styles.venueCard}>
                <VenueCard
                  venue={venue}
                  distance={100} // Calculate actual distance
                  peopleCount={Math.floor(Math.random() * 20)}
                  onPress={() => handleVenuePress(venue)}
                  onCheckIn={() => handleCheckIn(venue)}
                  variant="detailed"
                />
              </View>
            ))}
          </ScrollView>
        </View>

        {/* People in Venues Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>People Nearby</Text>
          {peopleInVenues.length > 0 ? (
            peopleInVenues.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                distance={50} // Calculate actual distance
                sharedInterests={2} // Calculate actual shared interests
                onPress={() => {/* Navigate to user profile */}}
                onWave={() => handleWave(user)}
                onBlock={() => {/* Handle block */}}
                onReport={() => {/* Handle report */}}
                style={styles.userCard}
              />
            ))
          ) : (
            <Card variant="flat" style={styles.emptyState}>
              <Ionicons name="people-outline" size={48} color={colors.text.tertiary} />
              <Text style={styles.emptyStateText}>
                No one is currently checked in nearby.{'\n'}
                Check in to a venue to see who's there!
              </Text>
            </Card>
          )}
        </View>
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
  
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  
  loadingText: {
    fontSize: typography.fontSize.lg,
    color: colors.text.secondary,
    marginTop: spacing.md,
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  
  retryButton: {
    minWidth: 120,
  },
  
  mapCard: {
    margin: spacing.md,
    height: 300,
    overflow: 'hidden',
  },
  
  map: {
    width: '100%',
    height: '100%',
  },
  
  section: {
    padding: spacing.md,
  },
  
  sectionTitle: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  
  venueCard: {
    width: width - spacing.md * 2,
    marginRight: spacing.md,
  },
  
  userCard: {
    marginBottom: spacing.md,
  },
  
  emptyState: {
    padding: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  emptyStateText: {
    fontSize: typography.fontSize.base,
    color: colors.text.tertiary,
    textAlign: 'center',
    marginTop: spacing.md,
    lineHeight: typography.lineHeight.normal,
  },
});
