import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { colors, typography, spacing, borderRadius } from '@venue-dating/ui/theme';
import { Button } from '@venue-dating/ui/components/Button';

const { width, height } = Dimensions.get('window');

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('../../assets/welcome-bg.jpg')}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.7)', 'rgba(0,0,0,0.9)']}
          style={styles.gradient}
        >
          <View style={styles.content}>
            <View style={styles.header}>
              <Text style={styles.logo}>💕</Text>
              <Text style={styles.title}>VenueMatch</Text>
              <Text style={styles.subtitle}>
                Discover connections in real-time at your favorite venues
              </Text>
            </View>

            <View style={styles.features}>
              <View style={styles.feature}>
                <Text style={styles.featureIcon}>📍</Text>
                <Text style={styles.featureText}>Check in to nearby venues</Text>
              </View>
              <View style={styles.feature}>
                <Text style={styles.featureIcon}>👋</Text>
                <Text style={styles.featureText}>Wave at people you like</Text>
              </View>
              <View style={styles.feature}>
                <Text style={styles.featureIcon}>💬</Text>
                <Text style={styles.featureText}>Chat with your matches</Text>
              </View>
              <View style={styles.feature}>
                <Text style={styles.featureIcon}>🛡️</Text>
                <Text style={styles.featureText}>Safe and secure dating</Text>
              </View>
            </View>

            <View style={styles.actions}>
              <Button
                variant="primary"
                size="lg"
                onPress={() => router.push('/(auth)/signup')}
                style={styles.primaryButton}
                fullWidth
              >
                Get Started
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                onPress={() => router.push('/(auth)/signin')}
                style={styles.secondaryButton}
                fullWidth
              >
                Sign In
              </Button>
              
              <Text style={styles.terms}>
                By continuing, you agree to our{' '}
                <Text style={styles.link}>Terms of Service</Text> and{' '}
                <Text style={styles.link}>Privacy Policy</Text>
              </Text>
            </View>
          </View>
        </LinearGradient>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.dark,
  },
  
  backgroundImage: {
    flex: 1,
    width: '100%',
  },
  
  gradient: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  
  content: {
    padding: spacing.xl,
    paddingBottom: spacing['3xl'],
  },
  
  header: {
    alignItems: 'center',
    marginBottom: spacing['2xl'],
  },
  
  logo: {
    fontSize: 64,
    marginBottom: spacing.md,
  },
  
  title: {
    fontSize: typography.fontSize['4xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.text.inverse,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  
  subtitle: {
    fontSize: typography.fontSize.lg,
    color: colors.text.inverse,
    textAlign: 'center',
    lineHeight: typography.lineHeight.relaxed,
    opacity: 0.9,
  },
  
  features: {
    marginBottom: spacing['2xl'],
  },
  
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  
  featureIcon: {
    fontSize: 24,
    marginRight: spacing.md,
    width: 32,
    textAlign: 'center',
  },
  
  featureText: {
    fontSize: typography.fontSize.base,
    color: colors.text.inverse,
    flex: 1,
    opacity: 0.9,
  },
  
  actions: {
    gap: spacing.md,
  },
  
  primaryButton: {
    backgroundColor: colors.secondary[600],
    borderColor: colors.secondary[600],
  },
  
  secondaryButton: {
    borderColor: colors.text.inverse,
  },
  
  terms: {
    fontSize: typography.fontSize.sm,
    color: colors.text.inverse,
    textAlign: 'center',
    opacity: 0.7,
    marginTop: spacing.md,
    lineHeight: typography.lineHeight.normal,
  },
  
  link: {
    color: colors.primary[300],
    textDecorationLine: 'underline',
  },
});
