import React, { useState, useMemo, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { Searchbar } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';
import { colors, fonts, typeScale, spacing, radii, sharedStyles } from '@/constants/theme';
import type { Category } from '@/constants/theme';
import { SITES, Site } from '@/src/data/sites';
import { SiteListRow } from '@/src/components/SiteListRow';

const QUICK_CATS: Category[] = ['Natural', 'Historical', 'Religious', 'Cultural'];

export default function SearchScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query?.trim()?.toLowerCase() ?? '';
    if (!q) return SITES;
    return SITES.filter((s) => {
      const nameMatch = s.name?.toLowerCase()?.includes(q);
      const catMatch = (s.categories ?? []).some((c) => c?.toLowerCase()?.includes(q));
      const townMatch = s.town?.toLowerCase()?.includes(q);
      return nameMatch || catMatch || townMatch;
    });
  }, [query]);

  const handleSitePress = useCallback(
    (id: string) => {
      router.push(`/site/${id}`);
    },
    [router],
  );

  const renderItem = useCallback(
    ({ item }: { item: Site }) => <SiteListRow site={item} onPress={handleSitePress} />,
    [handleSitePress],
  );

  const hasQuery = (query?.trim()?.length ?? 0) > 0;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + spacing.md }]}>
        <Text style={styles.title}>Search</Text>
        <Searchbar
          placeholder="Search by name or category"
          value={query}
          onChangeText={setQuery}
          style={styles.searchbar}
          inputStyle={styles.searchInput}
          iconColor={colors.secondaryText}
          placeholderTextColor={colors.secondaryText}
        />
        {/* Quick category chips */}
        <View style={styles.chipRow}>
          {QUICK_CATS.map((cat) => (
            <Pressable
              key={cat}
              onPress={() => setQuery(cat)}
              style={styles.quickChip}
            >
              <Text style={styles.quickChipText}>{cat}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* Results */}
      <View style={styles.resultsHeader}>
        <Text style={styles.resultsCount}>
          {hasQuery ? `${results?.length ?? 0} result${(results?.length ?? 0) !== 1 ? 's' : ''}` : 'All destinations'}
        </Text>
      </View>

      {(results?.length ?? 0) > 0 ? (
        <FlatList
          data={results}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: spacing.xxl }}
          keyboardShouldPersistTaps="handled"
        />
      ) : (
        <View style={styles.empty}>
          <MaterialCommunityIcons name="map-search-outline" size={64} color={colors.eyebrowTeal} />
          <Text style={styles.emptyTitle}>No sites match "{query}"</Text>
          <Text style={styles.emptyCaption}>Try a town name or a category like Natural.</Text>
          <Pressable style={[sharedStyles.secondaryButton, { marginTop: spacing.md }]} onPress={() => setQuery('')}>
            <Text style={sharedStyles.secondaryButtonText}>Clear search</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
  },
  title: {
    ...typeScale.title,
    color: colors.primaryText,
    marginBottom: spacing.md,
  },
  searchbar: {
    backgroundColor: colors.card,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.hairline,
    elevation: 0,
  },
  searchInput: {
    fontFamily: fonts.sans,
    fontSize: 15,
  },
  chipRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: spacing.sm,
    flexWrap: 'wrap',
  },
  quickChip: {
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.hairline,
    paddingHorizontal: 12,
    paddingVertical: 4,
    backgroundColor: colors.card,
  },
  quickChipText: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 12,
    color: colors.primaryText,
  },
  resultsHeader: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  resultsCount: {
    ...typeScale.caption,
    color: colors.secondaryText,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  emptyTitle: {
    ...typeScale.name,
    color: colors.primaryText,
    marginTop: spacing.md,
    textAlign: 'center',
  },
  emptyCaption: {
    ...typeScale.caption,
    color: colors.secondaryText,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
});
