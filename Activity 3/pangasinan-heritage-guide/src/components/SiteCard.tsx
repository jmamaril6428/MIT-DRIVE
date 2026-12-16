import React, { useCallback } from 'react';
import { View, Text, Pressable, StyleSheet, Platform } from 'react-native';
import { Image } from 'expo-image';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';
import { colors, fonts, typeScale, spacing, radii, sharedStyles } from '@/constants/theme';
import { Site } from '@/src/data/sites';
import { CategoryBadge } from './CategoryBadge';
import { useFavorites } from '@/src/context/FavoritesContext';
import * as Haptics from 'expo-haptics';

interface Props {
  site: Site;
  index: number;
  onPress: (id: string) => void;
}

export const SiteCard: React.FC<Props> = React.memo(({ site, index, onPress }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(site.id);

  const handlePress = useCallback(() => onPress(site.id), [onPress, site.id]);
  const handleFavorite = useCallback(() => {
    toggleFavorite(site.id);
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    }
  }, [toggleFavorite, site.id]);

  const desc = site.description?.slice(0, 100) ?? '';
  const descExcerpt = desc.length >= 100 ? desc + '…' : desc;

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={`View ${site.name}`}
    >
      <View style={styles.imageWrapper}>
        <Image
          source={site.image}
          style={styles.image}
          contentFit="cover"
          placeholder={{ blurhash: 'LKO2?U%2Tw=w]~RBVZRi};RPxuwH' }}
          transition={200}
        />
        <Pressable
          onPress={handleFavorite}
          style={styles.heartBadge}
          accessibilityLabel={fav ? `Remove ${site.name} from favorites` : `Add ${site.name} to favorites`}
          accessibilityRole="button"
          hitSlop={8}
        >
          <MaterialCommunityIcons
            name={fav ? 'heart' : 'heart-outline'}
            size={20}
            color={fav ? colors.accentGoldDark : colors.secondaryText}
          />
        </Pressable>
      </View>

      <View style={styles.meta}>
        <Text style={styles.eyebrow}>
          {String(index + 1).padStart(2, '0')} / {site.town?.toUpperCase?.() ?? ''}
        </Text>
        <Text style={styles.name}>{site.name}</Text>
        <View style={styles.badgeRow}>
          {(site.categories ?? []).map((cat) => (
            <CategoryBadge key={cat} category={cat} small />
          ))}
        </View>
        <Text style={styles.desc} numberOfLines={2}>{descExcerpt}</Text>
      </View>

      <View style={sharedStyles.hairline} />
    </Pressable>
  );
});

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  pressed: {
    opacity: 0.85,
  },
  imageWrapper: {
    borderRadius: radii.md,
    overflow: 'hidden',
    aspectRatio: 4 / 3,
    backgroundColor: colors.surface,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  heartBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  meta: {
    marginTop: spacing.sm,
  },
  eyebrow: {
    ...typeScale.eyebrow,
    color: colors.eyebrowTeal,
    marginBottom: 4,
  },
  name: {
    ...typeScale.name,
    color: colors.primaryText,
    marginBottom: 6,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 6,
  },
  desc: {
    ...typeScale.body,
    color: colors.bodyText,
  },
});
