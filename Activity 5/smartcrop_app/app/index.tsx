import { View, Text, StyleSheet, Pressable, ScrollView, Image, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Home() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const pickFromLibrary = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.9,
      allowsEditing: true,
      aspect: [1, 1],
    });
    if (!res.canceled && res.assets[0]?.uri) {
      router.push({ pathname: '/result', params: { uri: res.assets[0].uri } });
    }
  };

  return (
    <ScrollView style={styles.page} contentContainerStyle={{ paddingBottom: 40 + insets.bottom }}>
      <View style={styles.hero}>
        <View style={styles.leafBadge}><Text style={styles.leafEmoji}>🌿</Text></View>
        <Text style={styles.heroTitle}>SmartCrop</Text>
        <Text style={styles.heroSub}>On-device plant disease classification — works offline.</Text>
        <View style={styles.pillRow}>
          <View style={styles.pill}><Text style={styles.pillText}>TensorFlow Lite</Text></View>
          <View style={styles.pill}><Text style={styles.pillText}>38 classes</Text></View>
          <View style={styles.pill}><Text style={styles.pillText}>Offline</Text></View>
        </View>
      </View>

      <View style={styles.actions}>
        <Pressable style={[styles.cta, styles.primary]} onPress={() => router.push('/capture')}>
          <Text style={styles.ctaIcon}>📷</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.ctaTitle}>Capture a leaf</Text>
            <Text style={styles.ctaSub}>Use the camera to photograph a plant leaf</Text>
          </View>
          <Text style={styles.ctaArrow}>›</Text>
        </Pressable>

        <Pressable style={[styles.cta, styles.secondary]} onPress={pickFromLibrary}>
          <Text style={styles.ctaIcon}>🖼️</Text>
          <View style={{ flex: 1 }}>
            <Text style={[styles.ctaTitle, { color: '#065f46' }]}>Choose from photos</Text>
            <Text style={[styles.ctaSub, { color: '#047857' }]}>Pick an existing leaf photo</Text>
          </View>
          <Text style={[styles.ctaArrow, { color: '#065f46' }]}>›</Text>
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>How it works</Text>
      {[
        { n: '1', t: 'Photograph a single leaf', d: 'Fill the frame with one leaf on a plain background for best accuracy.' },
        { n: '2', t: 'On-device inference', d: 'A 5 MB TensorFlow Lite model classifies the image in under 200 ms.' },
        { n: '3', t: 'Get guidance', d: 'See the likely disease and offline-cached management recommendations.' },
      ].map((s) => (
        <View key={s.n} style={styles.step}>
          <View style={styles.stepNum}><Text style={styles.stepNumText}>{s.n}</Text></View>
          <View style={{ flex: 1 }}>
            <Text style={styles.stepTitle}>{s.t}</Text>
            <Text style={styles.stepDesc}>{s.d}</Text>
          </View>
        </View>
      ))}

      <Pressable style={styles.aboutBtn} onPress={() => router.push('/about')}>
        <Text style={styles.aboutText}>About the model →</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#f0fdf4' },
  hero: { padding: 24, paddingTop: 32, backgroundColor: '#065f46', borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
  leafBadge: { width: 56, height: 56, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  leafEmoji: { fontSize: 32 },
  heroTitle: { color: '#fff', fontSize: 28, fontWeight: '800', letterSpacing: -0.5 },
  heroSub: { color: '#d1fae5', fontSize: 15, marginTop: 6, lineHeight: 21 },
  pillRow: { flexDirection: 'row', gap: 8, marginTop: 14, flexWrap: 'wrap' },
  pill: { backgroundColor: 'rgba(255,255,255,0.12)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999 },
  pillText: { color: '#d1fae5', fontSize: 12, fontWeight: '600' },
  actions: { padding: 16, gap: 12 },
  cta: { borderRadius: 16, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12, elevation: 2, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 8, shadowOffset: { width: 0, height: 2 } },
  primary: { backgroundColor: '#059669' },
  secondary: { backgroundColor: '#ecfdf5', borderWidth: 1, borderColor: '#a7f3d0' },
  ctaIcon: { fontSize: 28 },
  ctaTitle: { color: '#fff', fontSize: 16, fontWeight: '700' },
  ctaSub: { color: '#d1fae5', fontSize: 13, marginTop: 2 },
  ctaArrow: { color: '#fff', fontSize: 28, fontWeight: '300' },
  sectionTitle: { paddingHorizontal: 20, marginTop: 8, marginBottom: 10, fontSize: 13, fontWeight: '700', color: '#065f46', letterSpacing: 1, textTransform: 'uppercase' },
  step: { flexDirection: 'row', gap: 12, paddingHorizontal: 20, paddingVertical: 10, alignItems: 'flex-start' },
  stepNum: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#dcfce7', alignItems: 'center', justifyContent: 'center' },
  stepNumText: { color: '#065f46', fontWeight: '800' },
  stepTitle: { fontSize: 15, fontWeight: '700', color: '#064e3b' },
  stepDesc: { fontSize: 13, color: '#4b5563', marginTop: 2, lineHeight: 19 },
  aboutBtn: { marginHorizontal: 20, marginTop: 20, padding: 14, borderRadius: 12, backgroundColor: '#fff', alignItems: 'center', borderWidth: 1, borderColor: '#d1fae5' },
  aboutText: { color: '#065f46', fontWeight: '700' },
});
