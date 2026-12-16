import React, { useCallback } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons';
import { colors, fonts, typeScale, spacing, radii, sharedStyles } from '@/constants/theme';
import { Site } from '@/src/data/sites';

interface Props {
  site: Site;
  onPress: (id: string) => void;
  trailing?: React.ReactNode;
}

export const SiteListRow: React.FC<Props> = React.memo(({ site, onPress, trailing }) => {
  const handlePress = useCallback(() => onPress(site.id), [onPress, site.id]);
  const primaryCat = site.categories?.[0] ?? 'Natural';

  return (
    <>
      <Pressable
        onPress={handlePress}
        style={({ pressed }) => [styles.row, pressed && styles.pressed]}
        accessibilityRole="button"
        accessibilityLabel={`View ${site.name}`}
      >
        <Image
          source={site.image}
          style={styles.thumb}
          contentFit="cover"
          placeholder={{ blurhash: 'LKO2?U%2Tw=w]~RBVZRi};RPxuwH' }}
          transition={200}
        />
        <View style={styles.info}>
          <Text style={styles.name} numberOfLines={1}>{site.name}</Text>
          <Text style={styles.secondary}>
            {site.town} · {primaryCat}
          </Text>
        </View>
        {trailing ?? (
          <MaterialCommunityIcons name="chevron-right" size={22} color={colors.secondaryText} />
        )}
      </Pressable>
      <View style={[sharedStyles.hairline, { marginLeft: 72 + spacing.md }]} />
    </>
  );
});

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    minHeight: 72,
  },
  pressed: {
    opacity: 0.85,
  },
  thumb: {
    width: 72,
    height: 72,
    borderRadius: 10,
    backgroundColor: colors.surface,
  },
  info: {
    flex: 1,
    marginLeft: spacing.md,
    justifyContent: 'center',
  },
  name: {
    ...typeScale.name,
    fontSize: 17,
    lineHeight: 22,
    color: colors.primaryText,
  },
  secondary: {
    ...typeScale.caption,
    color: colors.secondaryText,
    marginTop: 2,
  },
});
