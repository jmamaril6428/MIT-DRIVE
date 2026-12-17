/**
 * HeritageCard — the React Native twin of Activity 1's `.heritage-card`
 * molecule: image, place eyebrow, serif title, two-line summary, tags, CTA.
 */
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, font, radius, space, TARGET_MIN } from '../theme/tokens';
import { imageUrl, type HeritageSite } from '../services/api';

interface Props { site: HeritageSite; onPress: () => void }

export default function HeritageCard({ site, onPress }: Props) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: imageUrl(site) }} style={styles.image} accessibilityLabel={site.imageAlt} accessibilityIgnoresInvertColors />
      <View style={styles.body}>
        <Text style={styles.place}>{site.location.toUpperCase()}</Text>
        <Text style={styles.title} accessibilityRole="header">{site.name}</Text>
        <Text style={styles.summary} numberOfLines={2}>{site.summary}</Text>
        <View style={styles.tags}>
          {site.tags.map((tag, i) => (
            <Text key={tag} style={[styles.tag, i === 1 && styles.tagAccent]}>{tag}</Text>
          ))}
        </View>
        <Pressable
          onPress={onPress}
          accessibilityRole="button"
          accessibilityLabel={`View site details for ${site.name}`}
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Text style={styles.buttonText}>View site details</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.bg, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, overflow: 'hidden', marginBottom: space[4] },
  image: { width: '100%', aspectRatio: 3 / 2, backgroundColor: colors.slate100 },
  body: { padding: space[4], gap: space[2] },
  place: { color: colors.accent, fontSize: font.caption, fontWeight: '600', letterSpacing: 0.8 },
  title: { color: colors.textStrong, fontFamily: font.display, fontSize: font.h3, fontWeight: '700' },
  summary: { color: colors.textMuted, fontSize: font.small, lineHeight: 21 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: space[1] },
  tag: { backgroundColor: colors.primarySubtle, color: colors.sea700, fontSize: 12, paddingHorizontal: space[2], paddingVertical: 2, borderRadius: radius.pill, overflow: 'hidden' },
  tagAccent: { backgroundColor: colors.accentSubtle, color: colors.gold800 },
  button: { minHeight: TARGET_MIN, borderRadius: radius.pill, borderWidth: 1, borderColor: colors.borderStrong, alignItems: 'center', justifyContent: 'center', marginTop: space[2] },
  buttonPressed: { backgroundColor: colors.primarySubtle },
  buttonText: { color: colors.primary, fontWeight: '600', fontSize: font.small }
});
