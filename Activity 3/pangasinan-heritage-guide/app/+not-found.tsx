import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, typeScale, spacing, sharedStyles } from '@/constants/theme';

export default function NotFoundScreen() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Page not found</Text>
      <Pressable style={sharedStyles.primaryButton} onPress={() => router.replace('/tabs')}>
        <Text style={sharedStyles.primaryButtonText}>Back to guide</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  title: {
    ...typeScale.title,
    color: colors.primaryText,
    marginBottom: spacing.lg,
  },
});
