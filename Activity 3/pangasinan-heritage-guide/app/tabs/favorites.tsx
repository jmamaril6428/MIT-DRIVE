import React, { useCallback, useMemo, useState } from 'react';
import { View, Text, Pressable, StyleSheet, FlatList, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Snackbar } from 'react-native-paper';
import { Image } from 'expo-image';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';
import * as Haptics from 'expo-haptics';
import { colors, fonts, typeScale, spacing, radii, sharedStyles } from '@/constants/theme';
import { SITES, Site } from '@/src/data/sites';
import { useFavorites } from '@/src/context/FavoritesContext';
import { SiteListRow } from '@/src/components/SiteListRow';

const SUGGESTIONS = [
  SITES.find((s) => s.id === 'hundred-islands'),
  SITES.find((s) => s.id === 'manaoag-basilica'),
  SITES.find((s) => s.id === 'cape-bolinao-lighthouse'),
].filter(Boolean) as Site[];

export default function FavoritesScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { favoriteIds, removeFavorite, addFavorite } = useFavorites();
  const [snack, setSnack] = useState<{ visible: boolean; message: string; undoId?: string }>({
    visible: false,
    message: '',
  });

  const favSites = useMemo(() => {
    return (favoriteIds ?? []).map((id) => SITES.find((s) => s.id === id)).filter(Boolean) as Site[];
  }, [favoriteIds]);

  const count = favSites?.length ?? 0;

  const handleSitePress = useCallback(
    (id: string) => router.push(`/site/${id}`),
    [router],
  );

  const handleRemove = useCallback(
    (site: Site) => {
      removeFavorite(site.id);
      if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
      setSnack({ visible: true, message: `Removed ${site.name}`, undoId: site.id });
    },
    [removeFavorite],
  );

  const handleUndo = useCallback(() => {
    if (snack?.undoId) addFavorite(snack.undoId);
    setSnack((s) => ({ ...s, visible: false }));
  }, [snack?.undoId, addFavorite]);

  const renderItem = useCallback(
    ({ item }: { item: Site }) => (
      <SiteListRow
        site={item}
        onPress={handleSitePress}
        trailing={
          <Pressable
            onPress={() => handleRemove(item)}
            hitSlop={8}
            accessibilityLabel={`Remove ${item.name} from favorites`}
            accessibilityRole="button"
            style={styles.removeBtn}
          >
            <MaterialCommunityIcons name="heart-off-outline" size={22} color={colors.accentGoldDark} />
          </Pressable>
        }
      />
    ),
    [handleSitePress, handleRemove],
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyTitle}>No favorites yet</Text>
      <Text style={styles.emptyCaption}>Tap the heart on any site to save it here.</Text>

      <Text style={styles.suggestLabel}>Start with these</Text>
      <View style={styles.suggestRow}>
        {SUGGESTIONS.map((s) => (
          <Pressable
            key={s.id}
            style={({ pressed }) => [styles.suggestCard, pressed && { opacity: 0.85 }]}
            onPress={() => {
              addFavorite(s.id);
              if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
            }}
          >
            <Image source={s.image} style={styles.suggestImage} contentFit="cover" />
            <Text style={styles.suggestName} numberOfLines={2}>{s.name}</Text>
            <View style={styles.savePill}>
              <Text style={styles.savePillText}>Save</Text>
            </View>
          </Pressable>
        ))}
      </View>

      <Pressable style={[sharedStyles.primaryButton, { marginTop: spacing.lg }]} onPress={() => router.push('/tabs')}>
        <Text style={sharedStyles.primaryButtonText}>Browse all sites</Text>
      </Pressable>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={[styles.headerArea, { paddingTop: insets.top + spacing.md }]}>
        <Text style={styles.title}>Your favorites</Text>
        {/* Stat Band */}
        <View style={styles.statBand}>
          <Text style={styles.statNumber}>{count}</Text>
          <Text style={styles.statCaption}>places saved for your trip</Text>
        </View>
      </View>

      {count > 0 ? (
        <FlatList
          data={favSites}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: spacing.xxl }}
        />
      ) : (
        renderEmpty()
      )}

      <Snackbar
        visible={snack?.visible ?? false}
        onDismiss={() => setSnack((s) => ({ ...s, visible: false }))}
        duration={3000}
        action={{ label: 'Undo', onPress: handleUndo }}
        style={styles.snackbar}
      >
        {snack?.message ?? ''}
      </Snackbar>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerArea: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
  },
  title: {
    ...typeScale.title,
    color: colors.primaryText,
    marginBottom: spacing.md,
  },
  statBand: {
    backgroundColor: colors.primaryText,
    borderRadius: radii.lg,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  statNumber: {
    fontFamily: fonts.serif,
    fontSize: 36,
    color: colors.accentGold,
  },
  statCaption: {
    ...typeScale.body,
    color: 'rgba(255,255,255,0.85)',
    flex: 1,
  },
  removeBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  snackbar: {
    backgroundColor: colors.primaryText,
  },
  // Empty state
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    padding: spacing.lg,
  },
  emptyTitle: {
    ...typeScale.name,
    color: colors.primaryText,
    marginTop: spacing.lg,
  },
  emptyCaption: {
    ...typeScale.caption,
    color: colors.secondaryText,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
  suggestLabel: {
    ...typeScale.eyebrow,
    color: colors.eyebrowTeal,
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
  },
  suggestRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    width: '100%',
  },
  suggestCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: radii.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.hairline,
  },
  suggestImage: {
    width: '100%',
    aspectRatio: 1,
  },
  suggestName: {
    fontFamily: fonts.serif,
    fontSize: 13,
    lineHeight: 17,
    color: colors.primaryText,
    paddingHorizontal: 8,
    paddingTop: 6,
  },
  savePill: {
    alignSelf: 'flex-start',
    backgroundColor: colors.accentGold,
    borderRadius: radii.pill,
    paddingHorizontal: 10,
    paddingVertical: 3,
    margin: 8,
  },
  savePillText: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 11,
    color: colors.primaryText,
  },
});
