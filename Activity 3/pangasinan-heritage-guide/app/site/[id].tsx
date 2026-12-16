import React, { useMemo, useCallback, useRef, useEffect } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Linking, Platform, Animated as RNAnimated, useWindowDimensions } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Snackbar } from 'react-native-paper';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';
import * as Haptics from 'expo-haptics';
import { colors, fonts, typeScale, spacing, radii, categoryColors, sharedStyles } from '@/constants/theme';
import { SITES } from '@/src/data/sites';
import { CategoryBadge } from '@/src/components/CategoryBadge';
import { useFavorites } from '@/src/context/FavoritesContext';
import { useState } from 'react';

export default function SiteDetailScreen() {
  const { id = '' } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [snackVisible, setSnackVisible] = useState(false);
  const [snackMessage, setSnackMessage] = useState('');
  const heartScale = useRef(new RNAnimated.Value(1)).current;

  const site = useMemo(() => SITES.find((s) => s.id === id), [id]);
  const fav = isFavorite(id);

  const handleBack = useCallback(() => {
    if (router.canGoBack()) router.back();
    else router.replace('/tabs');
  }, [router]);

  const handleFavorite = useCallback(() => {
    toggleFavorite(id);
    const willBeFav = !fav;
    setSnackMessage(willBeFav ? 'Saved to favorites' : 'Removed from favorites');
    setSnackVisible(true);
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    }
    // Scale pop animation
    RNAnimated.sequence([
      RNAnimated.timing(heartScale, { toValue: 1.25, duration: 90, useNativeDriver: true }),
      RNAnimated.timing(heartScale, { toValue: 1, duration: 90, useNativeDriver: true }),
    ]).start();
  }, [toggleFavorite, id, fav, heartScale]);

  if (!site) {
    return (
      <View style={[styles.container, styles.center, { paddingTop: insets.top }]}>
        <MaterialCommunityIcons name="map-marker-off" size={64} color={colors.eyebrowTeal} />
        <Text style={styles.notFoundTitle}>Site not found</Text>
        <Pressable style={sharedStyles.primaryButton} onPress={handleBack}>
          <Text style={sharedStyles.primaryButtonText}>Back to guide</Text>
        </Pressable>
      </View>
    );
  }

  const heroH = width * 0.625; // 16:10
  const contact = site.contact;
  const hasContact = contact && (contact.place || contact.phone || contact.website || contact.facebook);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: spacing.xxl }} showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={{ height: heroH }}>
          <Image source={site.image} style={StyleSheet.absoluteFill} contentFit="cover" />
          <LinearGradient
            colors={['rgba(14,59,51,0.55)', 'transparent'] as const}
            style={[StyleSheet.absoluteFill, { height: heroH * 0.5 }]}
          />
        </View>

        {/* Content sheet */}
        <View style={[styles.sheet, { marginTop: -24 }]}>
          <Text style={styles.eyebrow}>{site.town?.toUpperCase?.() ?? ''}</Text>
          <Text style={styles.nameText}>{site.name}</Text>

          <View style={styles.badgeRow}>
            {(site.categories ?? []).map((cat) => (
              <CategoryBadge key={cat} category={cat} />
            ))}
          </View>

          {/* Info strip */}
          <View style={styles.infoStrip}>
            <View style={styles.infoRow}>
              <MaterialCommunityIcons name="map-marker-outline" size={18} color={colors.eyebrowTeal} />
              <Text style={styles.infoLabel}>Location</Text>
              <Text style={styles.infoValue}>{site.town}, Pangasinan</Text>
            </View>
            <View style={[sharedStyles.hairline, { marginVertical: spacing.sm }]} />
            <View style={styles.infoRow}>
              <MaterialCommunityIcons name="tag-outline" size={18} color={colors.eyebrowTeal} />
              <Text style={styles.infoLabel}>Category</Text>
              <Text style={styles.infoValue}>{(site.categories ?? []).join(', ')}</Text>
            </View>
          </View>

          {/* About */}
          <Text style={styles.aboutHeading}>About</Text>
          <Text style={styles.aboutText}>{site.description}</Text>

          {/* Contact */}
          {hasContact && (
            <>
              <Text style={styles.aboutHeading}>Visitor contact</Text>
              <View style={styles.contactCard}>
                {contact?.place && (
                  <View style={styles.contactRow}>
                    <MaterialCommunityIcons name="office-building-marker" size={18} color={colors.eyebrowTeal} />
                    <Text style={styles.contactText}>{contact.place}</Text>
                  </View>
                )}
                {contact?.phone && (
                  <Pressable
                    style={styles.contactRow}
                    onPress={() => Linking.openURL(`tel:${contact.phone}`).catch(() => {})}
                  >
                    <MaterialCommunityIcons name="phone-outline" size={18} color={colors.eyebrowTeal} />
                    <Text style={[styles.contactText, styles.link]}>{contact.phone}</Text>
                  </Pressable>
                )}
                {contact?.website && (
                  <Pressable
                    style={styles.contactRow}
                    onPress={() => Linking.openURL(contact.website!).catch(() => {})}
                  >
                    <MaterialCommunityIcons name="web" size={18} color={colors.eyebrowTeal} />
                    <Text style={[styles.contactText, styles.link]} numberOfLines={1}>{contact.website}</Text>
                  </Pressable>
                )}
                {contact?.facebook && (
                  <Pressable
                    style={styles.contactRow}
                    onPress={() => Linking.openURL(contact.facebook!).catch(() => {})}
                  >
                    <MaterialCommunityIcons name="facebook" size={18} color={colors.eyebrowTeal} />
                    <Text style={[styles.contactText, styles.link]} numberOfLines={1}>{contact.facebook}</Text>
                  </Pressable>
                )}
              </View>
            </>
          )}
        </View>
      </ScrollView>

      {/* Floating buttons */}
      <Pressable
        style={[styles.floatingBtn, { top: insets.top + 12, left: 16 }]}
        onPress={handleBack}
        accessibilityLabel="Go back"
        accessibilityRole="button"
      >
        <MaterialCommunityIcons name="arrow-left" size={22} color={colors.primaryText} />
      </Pressable>

      <Pressable
        style={[styles.floatingBtn, { top: insets.top + 12, right: 16 }]}
        onPress={handleFavorite}
        accessibilityLabel={fav ? 'Remove from favorites' : 'Add to favorites'}
        accessibilityRole="button"
      >
        <RNAnimated.View style={{ transform: [{ scale: heartScale }] }}>
          <MaterialCommunityIcons
            name={fav ? 'heart' : 'heart-outline'}
            size={22}
            color={fav ? colors.accentGoldDark : colors.primaryText}
          />
        </RNAnimated.View>
      </Pressable>

      <Snackbar
        visible={snackVisible}
        onDismiss={() => setSnackVisible(false)}
        duration={2000}
        style={styles.snackbar}
      >
        {snackMessage}
      </Snackbar>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  notFoundTitle: {
    ...typeScale.title,
    color: colors.primaryText,
    marginVertical: spacing.md,
  },
  sheet: {
    backgroundColor: colors.background,
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    padding: spacing.lg,
  },
  eyebrow: {
    ...typeScale.eyebrow,
    color: colors.eyebrowTeal,
    marginBottom: spacing.xs,
  },
  nameText: {
    fontFamily: fonts.serif,
    fontSize: 26,
    lineHeight: 32,
    color: colors.primaryText,
    marginBottom: spacing.sm,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: spacing.md,
  },
  infoStrip: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  infoLabel: {
    ...typeScale.caption,
    color: colors.secondaryText,
    width: 72,
  },
  infoValue: {
    ...typeScale.body,
    color: colors.primaryText,
    flex: 1,
  },
  aboutHeading: {
    ...typeScale.name,
    color: colors.primaryText,
    marginBottom: spacing.sm,
  },
  aboutText: {
    ...typeScale.body,
    color: colors.bodyText,
    marginBottom: spacing.lg,
  },
  contactCard: {
    borderWidth: 1,
    borderColor: colors.hairline,
    borderRadius: radii.md,
    padding: spacing.md,
    gap: spacing.sm,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  contactText: {
    ...typeScale.body,
    color: colors.bodyText,
    flex: 1,
  },
  link: {
    color: colors.eyebrowTeal,
  },
  floatingBtn: {
    position: 'absolute',
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(251,247,238,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
  },
  snackbar: {
    backgroundColor: colors.primaryText,
  },
});
