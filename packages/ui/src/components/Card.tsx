import React from 'react';
import {
  View,
  StyleSheet,
  ViewStyle,
  TouchableOpacity,
  TouchableOpacityProps,
} from 'react-native';
import { colors, spacing, borderRadius, shadows } from '../theme';

export interface CardProps extends TouchableOpacityProps {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'outlined' | 'flat';
  padding?: 'sm' | 'md' | 'lg' | 'xl';
  margin?: 'sm' | 'md' | 'lg' | 'xl';
  style?: ViewStyle;
  onPress?: () => void;
  disabled?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  padding = 'md',
  margin = 'sm',
  style,
  onPress,
  disabled = false,
  ...props
}) => {
  const cardStyles = [
    styles.base,
    styles[variant],
    styles[`padding${padding.charAt(0).toUpperCase() + padding.slice(1)}`],
    styles[`margin${margin.charAt(0).toUpperCase() + margin.slice(1)}`],
    style,
  ];

  if (onPress) {
    return (
      <TouchableOpacity
        style={cardStyles}
        onPress={onPress}
        disabled={disabled}
        activeOpacity={0.9}
        {...props}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <View style={cardStyles} {...props}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    backgroundColor: colors.background.primary,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  
  // Variants
  default: {
    ...shadows.sm,
    borderWidth: 1,
    borderColor: colors.border.light,
  },
  elevated: {
    ...shadows.lg,
    borderWidth: 0,
  },
  outlined: {
    ...shadows.none,
    borderWidth: 2,
    borderColor: colors.border.medium,
  },
  flat: {
    ...shadows.none,
    borderWidth: 0,
    backgroundColor: colors.background.secondary,
  },
  
  // Padding variants
  paddingSm: {
    padding: spacing.sm,
  },
  paddingMd: {
    padding: spacing.md,
  },
  paddingLg: {
    padding: spacing.lg,
  },
  paddingXl: {
    padding: spacing.xl,
  },
  
  // Margin variants
  marginSm: {
    margin: spacing.sm,
  },
  marginMd: {
    margin: spacing.md,
  },
  marginLg: {
    margin: spacing.lg,
  },
  marginXl: {
    margin: spacing.xl,
  },
});
