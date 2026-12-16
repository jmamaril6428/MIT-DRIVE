import { useRef, useState } from 'react';
import { View, Text, StyleSheet, Pressable, ActivityIndicator } from 'react-native';
import { CameraView, useCameraPermissions, type CameraType } from 'expo-camera';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

export default function Capture() {
  const router = useRouter();
  const [perm, requestPerm] = useCameraPermissions();
  const [facing, setFacing] = useState<CameraType>('back');
  const [busy, setBusy] = useState(false);
  const cam = useRef<CameraView>(null);

  if (!perm) return <View style={styles.center}><ActivityIndicator color="#065f46" /></View>;
  if (!perm.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.permTitle}>Camera access needed</Text>
        <Text style={styles.permBody}>SmartCrop needs the camera to photograph leaves for on-device classification. Nothing leaves your device.</Text>
        <Pressable style={styles.permBtn} onPress={requestPerm}><Text style={styles.permBtnText}>Grant camera access</Text></Pressable>
      </View>
    );
  }

  const snap = async () => {
    if (busy || !cam.current) return;
    setBusy(true);
    try {
      if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      const photo = await cam.current.takePictureAsync({ quality: 0.9, skipProcessing: false });
      if (photo?.uri) router.replace({ pathname: '/result', params: { uri: photo.uri } });
    } catch (e: unknown) {
      console.warn('capture failed', e);
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#000' }}>
      <CameraView ref={cam} style={{ flex: 1 }} facing={facing} />
      <View style={styles.frame} pointerEvents="none">
        <View style={styles.reticle} />
        <Text style={styles.frameHint}>Fill the frame with ONE leaf</Text>
      </View>
      <View style={styles.controls}>
        <Pressable style={styles.sideBtn} onPress={() => setFacing(f => f === 'back' ? 'front' : 'back')}>
          <Text style={styles.sideBtnText}>🔄</Text>
        </Pressable>
        <Pressable style={styles.shutter} onPress={snap} disabled={busy}>
          {busy ? <ActivityIndicator color="#065f46" /> : <View style={styles.shutterInner} />}
        </Pressable>
        <Pressable style={styles.sideBtn} onPress={() => router.back()}>
          <Text style={styles.sideBtnText}>✕</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, backgroundColor: '#f0fdf4', alignItems: 'center', justifyContent: 'center', padding: 24 },
  permTitle: { fontSize: 20, fontWeight: '800', color: '#065f46', marginBottom: 10, textAlign: 'center' },
  permBody: { fontSize: 14, color: '#4b5563', textAlign: 'center', marginBottom: 20, lineHeight: 20 },
  permBtn: { backgroundColor: '#059669', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 10 },
  permBtnText: { color: '#fff', fontWeight: '700' },
  frame: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 140, alignItems: 'center', justifyContent: 'center' },
  reticle: { width: 280, height: 280, borderRadius: 18, borderColor: 'rgba(255,255,255,0.8)', borderWidth: 2, borderStyle: 'dashed' },
  frameHint: { position: 'absolute', bottom: 20, color: '#fff', backgroundColor: 'rgba(0,0,0,0.4)', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 999, fontSize: 13 },
  controls: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 140, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', backgroundColor: 'rgba(0,0,0,0.5)' },
  sideBtn: { width: 54, height: 54, borderRadius: 27, backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center' },
  sideBtnText: { color: '#fff', fontSize: 22 },
  shutter: { width: 78, height: 78, borderRadius: 39, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', borderWidth: 4, borderColor: 'rgba(255,255,255,0.6)' },
  shutterInner: { width: 62, height: 62, borderRadius: 31, backgroundColor: '#fff', borderWidth: 2, borderColor: '#065f46' },
});
