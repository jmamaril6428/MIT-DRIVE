import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Pressable, ActivityIndicator, Platform } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { classifyDemo, type Prediction } from '@/lib/classifier';
import { recommendationFor } from '@/data/recommendations';

export default function Result() {
  const { uri = '' } = useLocalSearchParams<{ uri: string }>();
  const router = useRouter();
  const [pred, setPred] = useState<Prediction | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!uri) { setError('No image provided.'); return; }
    let cancelled = false;
    (async () => {
      try {
        // On native device, swap classifyDemo → classifyImage from lib/classifier.ts
        // once the TFLite model file is placed at assets/models/plant_disease.tflite.
        const p = await classifyDemo(uri);
        if (!cancelled) setPred(p);
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : 'Classification failed.');
      }
    })();
    return () => { cancelled = true; };
  }, [uri]);

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errTitle}>Could not classify</Text>
        <Text style={styles.errBody}>{error}</Text>
        <Pressable style={styles.btn} onPress={() => router.replace('/')}><Text style={styles.btnText}>Back to home</Text></Pressable>
      </View>
    );
  }

  if (!pred) {
    return (
      <View style={styles.center}>
        {!!uri && <Image source={{ uri }} style={styles.previewLoading} />}
        <ActivityIndicator size="large" color="#065f46" style={{ marginTop: 20 }} />
        <Text style={styles.loadingText}>Running on-device classification…</Text>
      </View>
    );
  }

  const rec = recommendationFor(pred.label);
  const sev = { ok: '#059669', watch: '#d97706', act: '#dc2626' }[rec.severity];
  const sevText = { ok: 'HEALTHY', watch: 'MONITOR', act: 'ACTION NEEDED' }[rec.severity];
  const [plant, disease] = pred.label.split('—');

  return (
    <ScrollView style={styles.page} contentContainerStyle={{ paddingBottom: 40 }}>
      {!!uri && <Image source={{ uri }} style={styles.preview} />}
      <View style={[styles.sevBanner, { backgroundColor: sev }]}>
        <Text style={styles.sevBannerText}>●  {sevText}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.plant}>{plant?.trim() || 'Unknown'}</Text>
        <Text style={styles.disease}>{disease?.trim() || pred.label}</Text>
        <View style={styles.confRow}>
          <View style={styles.confBar}><View style={[styles.confFill, { width: `${Math.round(pred.confidence * 100)}%` }]} /></View>
          <Text style={styles.confText}>{Math.round(pred.confidence * 100)}%</Text>
        </View>
        <Text style={styles.confCaption}>Confidence (top prediction)</Text>
      </View>

      <Text style={styles.sectionLabel}>Recommended actions</Text>
      <View style={styles.card}>
        <Text style={styles.summary}>{rec.summary}</Text>
        {rec.actions.map((a, i) => (
          <View key={i} style={styles.actionRow}>
            <Text style={styles.actionBullet}>✓</Text>
            <Text style={styles.actionText}>{a}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.sectionLabel}>Other possibilities</Text>
      <View style={styles.card}>
        {pred.topK.slice(1).map((t, i) => (
          <View key={i} style={styles.altRow}>
            <Text style={styles.altLabel} numberOfLines={1}>{t.label}</Text>
            <Text style={styles.altConf}>{Math.round(t.p * 100)}%</Text>
          </View>
        ))}
      </View>

      <View style={styles.footer}>
        <Pressable style={[styles.btn, styles.ghost]} onPress={() => router.replace('/')}>
          <Text style={[styles.btnText, { color: '#065f46' }]}>Done</Text>
        </Pressable>
        <Pressable style={styles.btn} onPress={() => router.replace('/capture')}>
          <Text style={styles.btnText}>Scan another</Text>
        </Pressable>
      </View>

      <Text style={styles.disclaimer}>Advisory only. For severe or unknown outbreaks, consult your local agricultural extension office.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#f0fdf4' },
  center: { flex: 1, backgroundColor: '#f0fdf4', alignItems: 'center', justifyContent: 'center', padding: 24 },
  previewLoading: { width: 180, height: 180, borderRadius: 16 },
  loadingText: { color: '#065f46', marginTop: 12, fontWeight: '600' },
  errTitle: { fontSize: 20, fontWeight: '800', color: '#991b1b', marginBottom: 8 },
  errBody: { fontSize: 14, color: '#7f1d1d', textAlign: 'center', marginBottom: 20 },
  preview: { width: '100%', height: 260, backgroundColor: '#000' },
  sevBanner: { paddingVertical: 10, alignItems: 'center' },
  sevBannerText: { color: '#fff', fontWeight: '800', letterSpacing: 1 },
  card: { backgroundColor: '#fff', margin: 12, padding: 16, borderRadius: 14, borderWidth: 1, borderColor: '#d1fae5' },
  plant: { fontSize: 13, fontWeight: '700', color: '#059669', letterSpacing: 1, textTransform: 'uppercase' },
  disease: { fontSize: 22, fontWeight: '800', color: '#064e3b', marginTop: 4 },
  confRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 14 },
  confBar: { flex: 1, height: 10, borderRadius: 5, backgroundColor: '#e5e7eb', overflow: 'hidden' },
  confFill: { height: '100%', backgroundColor: '#059669', borderRadius: 5 },
  confText: { fontWeight: '800', color: '#065f46', minWidth: 42, textAlign: 'right' },
  confCaption: { color: '#6b7280', fontSize: 12, marginTop: 4 },
  sectionLabel: { paddingHorizontal: 20, paddingTop: 8, fontSize: 12, fontWeight: '700', color: '#065f46', letterSpacing: 1, textTransform: 'uppercase' },
  summary: { color: '#064e3b', marginBottom: 10, lineHeight: 20 },
  actionRow: { flexDirection: 'row', gap: 10, alignItems: 'flex-start', paddingVertical: 6 },
  actionBullet: { color: '#059669', fontWeight: '800', fontSize: 15, width: 16 },
  actionText: { color: '#1f2937', flex: 1, lineHeight: 20 },
  altRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#f0fdf4' },
  altLabel: { color: '#374151', flex: 1, marginRight: 8 },
  altConf: { color: '#065f46', fontWeight: '700' },
  footer: { flexDirection: 'row', gap: 10, padding: 16 },
  btn: { flex: 1, backgroundColor: '#059669', paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  ghost: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#d1fae5' },
  btnText: { color: '#fff', fontWeight: '800' },
  disclaimer: { textAlign: 'center', color: '#6b7280', fontSize: 12, paddingHorizontal: 30, marginTop: 10, lineHeight: 17 },
});
