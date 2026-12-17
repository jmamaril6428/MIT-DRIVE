/** HomeScreen — tourist view: all heritage sites from GET /sites, offline fallback for weak signal. */
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, RefreshControl, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import HeritageCard from '../components/HeritageCard';
import { loadSites, type HeritageSite } from '../services/api';
import { colors, font, space } from '../theme/tokens';
import type { HomeStackParams } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<HomeStackParams, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const [sites, setSites] = useState<HeritageSite[]>([]);
  const [offline, setOffline] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setError(null);
    try {
      const res = await loadSites();
      setSites(res.sites);
      setOffline(res.offline);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not load heritage sites.');
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  if (loading) return <View style={styles.center}><ActivityIndicator color={colors.primary} accessibilityLabel="Loading heritage sites" /></View>;

  return (
    <FlatList
      style={styles.list}
      contentContainerStyle={styles.content}
      data={sites}
      keyExtractor={(s) => s.slug}
      refreshControl={<RefreshControl refreshing={false} onRefresh={load} tintColor={colors.primary} />}
      ListHeaderComponent={
        <View style={styles.header}>
          <Text style={styles.eyebrow}>PANGASINAN HERITAGE</Text>
          <Text style={styles.h1} accessibilityRole="header">Discover the province</Text>
          <Text style={styles.lead}>Islands, a historic lighthouse and warm springs — three places that tell Pangasinan's story of water.</Text>
          {offline && <Text style={styles.notice} accessibilityRole="alert">Offline copy shown — pull down to retry the live API.</Text>}
          {error && (
            <Pressable onPress={load} accessibilityRole="button"><Text style={styles.error}>{error} Tap to retry.</Text></Pressable>
          )}
        </View>
      }
      renderItem={({ item }) => <HeritageCard site={item} onPress={() => navigation.navigate('SiteDetail', { slug: item.slug, name: item.name })} />}
    />
  );
}

const styles = StyleSheet.create({
  list: { backgroundColor: colors.surface },
  content: { padding: space[4] },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface },
  header: { marginBottom: space[4], gap: space[2] },
  eyebrow: { color: colors.accent, fontSize: font.caption, fontWeight: '600', letterSpacing: 0.8 },
  h1: { color: colors.textStrong, fontFamily: font.display, fontSize: font.h1, fontWeight: '700' },
  lead: { color: colors.text, fontSize: font.body, lineHeight: 24 },
  notice: { backgroundColor: colors.accentSubtle, color: colors.gold800, padding: space[3], borderRadius: 10, fontSize: font.small },
  error: { backgroundColor: colors.dangerSubtle, color: colors.danger, padding: space[3], borderRadius: 10, fontSize: font.small }
});
