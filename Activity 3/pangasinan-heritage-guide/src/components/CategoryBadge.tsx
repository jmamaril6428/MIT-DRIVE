import React from 'react';
import { View, Text, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { Category, categoryColors, fonts, radii } from '@/constants/theme';

interface Props {
  category: Category;
  small?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const CategoryBadge: React.FC<Props> = ({ category, small, style }) => {
  const c = categoryColors[category] ?? categoryColors.Natural;
  return (
    <View style={[styles.badge, small && styles.small, { backgroundColor: c.background }, style]}>
      <Text style={[styles.text, small && styles.smallText, { color: c.text }]}>{category}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    borderRadius: radii.pill,
    paddingHorizontal: 12,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  small: {
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  text: {
    fontFamily: fonts.sansSemiBold,
    fontSize: 12,
    lineHeight: 16,
  },
  smallText: {
    fontSize: 11,
    lineHeight: 14,
  },
});
