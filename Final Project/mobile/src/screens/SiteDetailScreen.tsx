/** SiteDetailScreen — full description, visitor tip and photo credit for one site (GET /sites/:slug). */
import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, Linking, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { formatDate, imageUrl, loadSite, type HeritageSite } from '../services/api';
import { colors, font, radius, space } from '../theme/tokens';
import type { HomeStackParams } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<HomeStackParams, 'SiteDetail'>;

export default function SiteDetailScreen({ route }: Props) {
  const [site, setSite] = useState<HeritageSite | null | undefined>(undefined);
  useEffect(() => { loadSite(route.params.slug).then(setSite).catch(() => setSite(null)); }, [route.params.slug]);

  if (site === undefined) return <View style={styles.center}><ActivityIndicator color={colors.primary} accessibilityLabel="Loading site" /></View>;
  if (site === null) return <View style={styles.center}><Text style={styles.body}>This heritage site could not be found.</Text></View>;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={{ paddingBottom: space[8] }}>
      <Image source={{ uri: imageUrl(site) }} style={styles.image} accessibilityLabel={site.imageAlt} />
      <View style={styles.content}>
        <Text style={styles.place}>{site.location.toUpperCase()} · {site.category.toUpperCase()}</Text>
        <Text style={styles.h1} accessibilityRole="header">{site.name}</Text>
        <Text style={styles.lead}>{site.summary}</Text>
        <Text style={styles.body}>{site.description}</Text>
        <View style={styles.tip}>
          <Text style={styles.tipTitle}>Visitor tip</Text>
          <Text style={styles.body}>{site.visitorTip}</Text>
        </View>
        <View style={styles.tags}>{site.tags.map((t) => <Text key={t} style={styles.tag}>{t}</Text>)}</View>
        {site.imageCredit && (
          <Text style={styles.credit} accessibilityRole="link" onPress={() => Linking.openURL(site.imageCredit!.url)}>
            Photo: {site.imageCredit.source}. {site.imageCredit.note}
          </Text>
        )}
        <Text style={styles.credit}>Content updated {formatDate(site.updatedAt)}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.bg },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: space[6] },
  image: { width: '100%', aspectRatio: 3 / 2, backgroundColor: colors.slate100 },
  content: { padding: space[5], gap: space[3] },
  place: { color: colors.accent, fontSize: font.caption, fontWeight: '600', letterSpacing: 0.8 },
  h1: { color: colors.textStrong, fontFamily: font.display, fontSize: font.h2, fontWeight: '700' },
  lead: { color: colors.textStrong, fontSize: 17, lineHeight: 26 },
  body: { color: colors.text, fontSize: font.body, lineHeight: 25 },
  tip: { backgroundColor: colors.primarySubtle, borderLeftWidth: 3, borderLeftColor: colors.accent, borderRadius: radius.md, padding: space[4], gap: space[1] },
  tipTitle: { color: colors.sea700, fontWeight: '700' },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: space[1] },
  tag: { backgroundColor: colors.primarySubtle, color: colors.sea700, fontSize: 12, paddingHorizontal: space[2], paddingVertical: 2, borderRadius: radius.pill, overflow: 'hidden' },
  credit: { color: colors.textMuted, fontSize: font.caption, lineHeight: 19 }
});
