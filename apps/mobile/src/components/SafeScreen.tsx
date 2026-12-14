import type { ReactNode } from 'react';
import { Platform, StatusBar, View, type ViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface SafeScreenProps extends ViewProps {
  children: ReactNode;
  includeBottom?: boolean;
}

/**
 * Safe-area-aware screen wrapper with notch/punch-hole fallback for iOS modals and Android.
 */
export function SafeScreen({
  children,
  includeBottom = false,
  className = '',
  style,
  ...rest
}: SafeScreenProps) {
  const insets = useSafeAreaInsets();

  const safeTop = Math.max(
    insets.top,
    Platform.OS === 'android' ? (StatusBar.currentHeight ?? 24) : 0,
  );
  const safeBottom = includeBottom ? Math.max(insets.bottom, 16) : 0;

  return (
    <View
      className={`flex-1 bg-background ${className}`}
      style={[{ paddingTop: safeTop, paddingBottom: safeBottom }, style]}
      {...rest}
    >
      {children}
    </View>
  );
}
