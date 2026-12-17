/** SearchScreen — text + category filter using the SAME filterSites() as the web admin table. */
import { useEffect, useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import SearchBar from '../components/SearchBar';
import HeritageCard from '../components/HeritageCard';
import { loadSites, searchSites, type HeritageSite } from '../services/api';
import { colors, font, space } from '../theme/tokens';
import type { SearchStackParams } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<SearchStackParams, 'Search'>;

export default function SearchScreen({ navigation }: Props) {
  const [all, setAll] = useState<HeritageSite[]>([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  useEffect(() => { loadSites().then((r) => setAll(r.sites)).catch(() => setAll([])); }, []);
  const results = useMemo(() => searchSites(all, query, category), [all, query, category]);

  return (
    <FlatList
      style={styles.list}
      contentContainerStyle={styles.content}
      data={results}
      keyExtractor={(s) => s.slug}
      keyboardShouldPersistTaps="handled"
      ListHeaderComponent={
        <View>
          <SearchBar query={query} onQuery={setQuery} category={category} onCategory={setCategory} />
          <Text style={styles.status} accessibilityLiveRegion="polite">{results.length} site{results.length === 1 ? '' : 's'} found</Text>
        </View>
      }
      ListEmptyComponent={<Text style={styles.empty}>No heritage sites match “{query}”. Try a town such as Alaminos, Bolinao or Balungao.</Text>}
      renderItem={({ item }) => <HeritageCard site={item} onPress={() => navigation.navigate('SiteDetail', { slug: item.slug, name: item.name })} />}
    />
  );
}

const styles = StyleSheet.create({
  list: { backgroundColor: colors.surface },
  content: { padding: space[4] },
  status: { color: colors.textMuted, fontSize: font.small, marginBottom: space[3] },
  empty: { color: colors.text, fontSize: font.body, lineHeight: 24 }
});
