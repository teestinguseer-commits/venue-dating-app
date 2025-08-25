import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ViewStyle,
  TouchableOpacity,
  TouchableOpacityProps,
} from 'react-native';
import { colors, typography, spacing, borderRadius } from '../theme';

export interface AvatarProps extends TouchableOpacityProps {
  source?: string | null;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  fallback?: string;
  variant?: 'circular' | 'rounded' | 'square';
  onPress?: () => void;
  style?: ViewStyle;
}

export const Avatar: React.FC<AvatarProps> = ({
  source,
  size = 'md',
  fallback,
  variant = 'circular',
  onPress,
  style,
  ...props
}) => {
  const sizeStyles = {
    xs: { width: 24, height: 24, fontSize: typography.fontSize.xs },
    sm: { width: 32, height: 32, fontSize: typography.fontSize.sm },
    md: { width: 40, height: 40, fontSize: typography.fontSize.base },
    lg: { width: 48, height: 48, fontSize: typography.fontSize.lg },
    xl: { width: 64, height: 64, fontSize: typography.fontSize.xl },
    '2xl': { width: 80, height: 80, fontSize: typography.fontSize['2xl'] },
  };

  const variantStyles = {
    circular: { borderRadius: borderRadius.full },
    rounded: { borderRadius: borderRadius.lg },
    square: { borderRadius: borderRadius.md },
  };

  const avatarStyles = [
    styles.base,
    sizeStyles[size],
    variantStyles[variant],
    style,
  ];

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const renderContent = () => {
    if (source) {
      return (
        <Image
          source={{ uri: source }}
          style={[styles.image, sizeStyles[size], variantStyles[variant]]}
          resizeMode="cover"
        />
      );
    }

    if (fallback) {
      return (
        <View style={[styles.fallback, avatarStyles]}>
          <Text style={[styles.fallbackText, { fontSize: sizeStyles[size].fontSize }]}>
            {getInitials(fallback)}
          </Text>
        </View>
      );
    }

    return (
      <View style={[styles.placeholder, avatarStyles]}>
        <Text style={[styles.placeholderText, { fontSize: sizeStyles[size].fontSize }]}>
          👤
        </Text>
      </View>
    );
  };

  if (onPress) {
    return (
      <TouchableOpacity
        style={avatarStyles}
        onPress={onPress}
        activeOpacity={0.8}
        {...props}
      >
        {renderContent()}
      </TouchableOpacity>
    );
  }

  return (
    <View style={avatarStyles}>
      {renderContent()}
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  
  image: {
    width: '100%',
    height: '100%',
  },
  
  fallback: {
    backgroundColor: colors.primary[200],
  },
  
  fallbackText: {
    fontWeight: typography.fontWeight.bold,
    color: colors.primary[700],
  },
  
  placeholder: {
    backgroundColor: colors.neutral[200],
  },
  
  placeholderText: {
    color: colors.neutral[500],
  },
});
