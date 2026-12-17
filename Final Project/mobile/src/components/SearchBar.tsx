/** SearchBar — mirrors Activity 1's Search Form molecule: labelled field + category chips. */
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, font, radius, space, TARGET_MIN } from '../theme/tokens';
import { CATEGORIES } from '../services/api';

interface Props { query: string; onQuery: (q: string) => void; category: string; onCategory: (c: string) => void }

export default function SearchBar({ query, onQuery, category, onCategory }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label} nativeID="search-label">Search heritage sites</Text>
      <TextInput
        value={query}
        onChangeText={onQuery}
        placeholder="Try Bolinao"
        placeholderTextColor={colors.textMuted}
        accessibilityLabelledBy="search-label"
        accessibilityLabel="Search heritage sites"
        returnKeyType="search"
        autoCorrect={false}
        style={styles.input}
      />
      <Text style={styles.label}>Category</Text>
      <View style={styles.chips} accessibilityRole="radiogroup">
        {['', ...CATEGORIES].map((c) => {
          const selected = c === category;
          return (
            <Pressable key={c || 'all'} onPress={() => onCategory(c)} accessibilityRole="radio" accessibilityState={{ selected }}
              style={[styles.chip, selected && styles.chipSelected]}>
              <Text style={[styles.chipText, selected && styles.chipTextSelected]}>{c ? c[0].toUpperCase() + c.slice(1) : 'All'}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { backgroundColor: colors.bg, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, padding: space[4], gap: space[2], marginBottom: space[4] },
  label: { color: colors.textStrong, fontSize: font.caption, fontWeight: '600' },
  input: { minHeight: TARGET_MIN, borderWidth: 1, borderColor: colors.borderStrong, borderRadius: radius.md, paddingHorizontal: space[4], fontSize: font.body, color: colors.textStrong, backgroundColor: colors.white },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space[2] },
  chip: { minHeight: TARGET_MIN, paddingHorizontal: space[4], borderRadius: radius.pill, borderWidth: 1, borderColor: colors.borderStrong, justifyContent: 'center' },
  chipSelected: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { color: colors.primary, fontWeight: '600', fontSize: font.small },
  chipTextSelected: { color: colors.white }
});
