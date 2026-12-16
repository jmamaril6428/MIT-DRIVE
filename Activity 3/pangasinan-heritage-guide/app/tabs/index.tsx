import React, { useState, useCallback, useRef, useMemo } from 'react';
import { View, Text, Pressable, StyleSheet, FlatList, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';
import { colors, fonts, typeScale, spacing, radii, sharedStyles, categoryColors } from '@/constants/theme';
import type { Category } from '@/constants/theme';
import { SITES, Site } from '@/src/data/sites';
import { SiteCard } from '@/src/components/SiteCard';

const CATEGORIES: ('All' | Category)[] = ['All', 'Natural', 'Historical', 'Religious', 'Cultural'];

export default function HomeScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [selectedCategory, setSelectedCategory] = useState<'All' | Category>('All');
  const listRef = useRef<FlatList<Site>>(null);

  const filteredSites = useMemo(() => {
    if (selectedCategory === 'All') return SITES;
    return SITES.filter((s) => (s.categories ?? []).includes(selectedCategory));
  }, [selectedCategory]);

  const handleSitePress = useCallback(
    (id: string) => {
      router.push(`/site/${id}`);
    },
    [router],
  );

  const scrollToList = useCallback(() => {
    listRef.current?.scrollToIndex?.({ index: 0, animated: true, viewOffset: 0 });
  }, []);

  const heroHeight = Math.min(width * 0.85, 360);

  const renderHeader = () => (
    <>
      {/* Hero */}
      <View style={[styles.hero, { height: heroHeight, paddingTop: insets.top + 12 }]}>
        <Image
          source={require('@/assets/images/sites/hundred_islands.jpg')}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
        />
        <LinearGradient
          colors={['rgba(14,59,51,0.30)', 'rgba(14,59,51,0.85)'] as const}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.heroContent}>
          <View style={styles.logoRow}>
            <MaterialCommunityIcons name="weather-sunset" size={22} color={colors.accentGold} />
            <Text style={styles.logoText}>Pangasinan</Text>
          </View>
          <View style={styles.eyebrowRow}>
            <View style={styles.eyebrowLine} />
            <Text style={styles.eyebrowText}>ILOCOS REGION · PHILIPPINES</Text>
          </View>
          <Text style={styles.heroTitleWhite}>Discover</Text>
          <Text style={styles.heroTitleGold}>Pangasinan</Text>
          <Text style={styles.heroBody}>
            Islands, lighthouses, shrines and springs of Pangasinan.
          </Text>
          <Pressable style={styles.heroPill} onPress={scrollToList}>
            <Text style={styles.heroPillText}>Explore destinations</Text>
            <MaterialCommunityIcons name="arrow-down" size={16} color={colors.primaryText} />
          </Pressable>
        </View>
        <View style={styles.heroCaption}>
          <MaterialCommunityIcons name="map-marker" size={14} color={colors.accentGold} />
          <Text style={styles.heroCaptionText}>Hundred Islands, Alaminos</Text>
        </View>
      </View>

      {/* Section Header */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionEyebrow}>THE DESTINATION GUIDE</Text>
        <Text style={styles.sectionTitle}>Heritage highlights</Text>
        <Text style={styles.sectionCaption}>{SITES?.length ?? 0} sites across 6 towns</Text>
      </View>

      {/* Category Chips */}
      <View style={styles.chipScroll}>
        {CATEGORIES.map((cat) => {
          const selected = cat === selectedCategory;
          return (
            <Pressable
              key={cat}
              onPress={() => setSelectedCategory(cat)}
              style={[styles.chip, selected && styles.chipSelected]}
            >
              <Text style={[styles.chipText, selected && styles.chipTextSelected]}>{cat}</Text>
            </Pressable>
          );
        })}
      </View>

      {filteredSites.length === 0 && (
        <View style={styles.emptyFilter}>
          <Text style={styles.emptyFilterText}>No sites in this category yet</Text>
          <Pressable onPress={() => setSelectedCategory('All')}>
            <Text style={styles.showAll}>Show all</Text>
          </Pressable>
        </View>
      )}
    </>
  );

  const renderItem = useCallback(
    ({ item, index }: { item: Site; index: number }) => (
      <SiteCard site={item} index={index} onPress={handleSitePress} />
    ),
    [handleSitePress],
  );

  return (
    <View style={styles.container}>
      <FlatList
        ref={listRef}
        data={filteredSites}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={{ paddingBottom: spacing.xxl }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  // Hero
  hero: {
    position: 'relative',
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  heroContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: spacing.md,
  },
  logoText: {
    fontFamily: fonts.serif,
    fontSize: 18,
    color: '#FFFFFF',
  },
  eyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: spacing.sm,
  },
  eyebrowLine: {
    width: 24,
    height: 1,
    backgroundColor: colors.accentGold,
  },
  eyebrowText: {
    ...typeScale.eyebrow,
    color: colors.accentGold,
  },
  heroTitleWhite: {
    ...typeScale.display,
    color: '#FFFFFF',
  },
  heroTitleGold: {
    fontFamily: fonts.serifItalic,
    fontSize: 44,
    lineHeight: 48,
    color: colors.accentGold,
  },
  heroBody: {
    ...typeScale.body,
    color: 'rgba(255,255,255,0.85)',
    marginTop: spacing.sm,
    marginBottom: spacing.md,
  },
  heroPill: {
    ...sharedStyles.primaryButton,
    alignSelf: 'flex-start',
    gap: 6,
  },
  heroPillText: {
    ...sharedStyles.primaryButtonText,
  },
  heroCaption: {
    position: 'absolute',
    bottom: 12,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  heroCaptionText: {
    ...typeScale.caption,
    color: 'rgba(255,255,255,0.8)',
  },
  // Section Header
  sectionHeader: {
    padding: spacing.lg,
    paddingTop: spacing.xl,
  },
  sectionEyebrow: {
    ...typeScale.eyebrow,
    color: colors.eyebrowTeal,
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    ...typeScale.title,
    color: colors.primaryText,
    marginBottom: 4,
  },
  sectionCaption: {
    ...typeScale.caption,
    color: colors.secondaryText,
  },
  // Chips
  chipScroll: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    gap: 8,
    marginBottom: spacing.md,
    flexWrap: 'wrap',
  },
  chip: {
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.hairline,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  chipSelected: {
    backgroundColor: colors.primaryText,
    borderColor: colors.primaryText,
  },
  chipText: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 13,
    color: colors.primaryText,
  },
  chipTextSelected: {
    color: colors.background,
  },
  emptyFilter: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  emptyFilterText: {
    ...typeScale.body,
    color: colors.secondaryText,
    marginBottom: spacing.sm,
  },
  showAll: {
    ...typeScale.body,
    color: colors.eyebrowTeal,
    fontFamily: fonts.sansSemiBold,
  },
});
