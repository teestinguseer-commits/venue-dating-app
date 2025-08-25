import React, { forwardRef } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TextInputProps,
  ViewStyle,
} from 'react-native';
import { colors, typography, spacing, borderRadius, shadows } from '../theme';

export interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: ViewStyle;
  variant?: 'default' | 'outlined' | 'filled';
  size?: 'sm' | 'md' | 'lg';
}

export const Input = forwardRef<TextInput, InputProps>(
  (
    {
      label,
      error,
      leftIcon,
      rightIcon,
      containerStyle,
      variant = 'default',
      size = 'md',
      style,
      ...props
    },
    ref
  ) => {
    const inputStyles = [
      styles.base,
      styles[variant],
      styles[size],
      error && styles.error,
      style,
    ];

    const containerStyles = [
      styles.container,
      containerStyle,
    ];

    return (
      <View style={containerStyles}>
        {label && <Text style={styles.label}>{label}</Text>}
        
        <View style={styles.inputContainer}>
          {leftIcon && (
            <View style={styles.leftIcon}>
              {leftIcon}
            </View>
          )}
          
          <TextInput
            ref={ref}
            style={inputStyles}
            placeholderTextColor={colors.text.tertiary}
            {...props}
          />
          
          {rightIcon && (
            <View style={styles.rightIcon}>
              {rightIcon}
            </View>
          )}
        </View>
        
        {error && <Text style={styles.errorText}>{error}</Text>}
      </View>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  
  label: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  
  base: {
    flex: 1,
    borderWidth: 1,
    borderRadius: borderRadius.md,
    fontSize: typography.fontSize.base,
    color: colors.text.primary,
    backgroundColor: colors.background.primary,
  },
  
  // Variants
  default: {
    borderColor: colors.border.medium,
    backgroundColor: colors.background.primary,
  },
  outlined: {
    borderColor: colors.primary[400],
    backgroundColor: 'transparent',
  },
  filled: {
    borderColor: 'transparent',
    backgroundColor: colors.background.secondary,
  },
  
  // Sizes
  sm: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    minHeight: 36,
  },
  md: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    minHeight: 44,
  },
  lg: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    minHeight: 52,
  },
  
  // States
  error: {
    borderColor: colors.error[500],
  },
  
  leftIcon: {
    position: 'absolute',
    left: spacing.sm,
    zIndex: 1,
  },
  
  rightIcon: {
    position: 'absolute',
    right: spacing.sm,
    zIndex: 1,
  },
  
  errorText: {
    fontSize: typography.fontSize.xs,
    color: colors.error[500],
    marginTop: spacing.xs,
  },
});
