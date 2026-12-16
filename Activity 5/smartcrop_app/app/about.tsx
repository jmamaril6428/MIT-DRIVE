import { View, Text, StyleSheet, ScrollView, Linking, Pressable } from 'react-native';

export default function About() {
  return (
    <ScrollView style={styles.page} contentContainerStyle={{ padding: 20 }}>
      <Text style={styles.h1}>SmartCrop</Text>
      <Text style={styles.sub}>On-device plant disease classification</Text>

      <Text style={styles.h2}>Model</Text>
      <Text style={styles.body}>
        Rishit Dagli's PlantVillage TensorFlow Lite model, trained on 38 plant–disease classes.
        Bundled with the app (≈5 MB) so inference runs fully offline post-install.
      </Text>
      <Pressable onPress={() => Linking.openURL('https://www.kaggle.com/models/rishitdagli/plant-disease/tfLite')}>
        <Text style={styles.link}>https://www.kaggle.com/models/rishitdagli/plant-disease/tfLite</Text>
      </Pressable>

      <Text style={styles.h2}>Pipeline</Text>
      <Text style={styles.body}>
        Camera / gallery → resize 224×224 → Float32 [1,224,224,3] normalized 0..1 → TFLite inference via
        react-native-fast-tflite → argmax over 38 classes → label + offline-cached disease management guidance.
      </Text>

      <Text style={styles.h2}>Offline</Text>
      <Text style={styles.body}>
        After installation the app never makes a network call. The model, the 38-class label list, and
        the disease-management recommendation dictionary are all bundled in the APK / IPA.
      </Text>

      <Text style={styles.h2}>Privacy</Text>
      <Text style={styles.body}>
        Photos stay on the device. SmartCrop does not upload images or predictions anywhere.
      </Text>

      <Text style={styles.h2}>Author</Text>
      <Text style={styles.body}>
        Julius Cesar O. Mamaril — MIT-25-1-SAS-0137{"\n"}
        MITS02a Advanced Web and Mobile Development{"\n"}
        Instructor: Prof. Arni-Rie Felix Tamayo
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#f0fdf4' },
  h1: { fontSize: 28, fontWeight: '800', color: '#065f46' },
  sub: { color: '#4b5563', marginBottom: 12 },
  h2: { fontSize: 15, fontWeight: '800', color: '#065f46', marginTop: 20, marginBottom: 6, textTransform: 'uppercase', letterSpacing: 1 },
  body: { color: '#1f2937', lineHeight: 22 },
  link: { color: '#059669', marginTop: 6, textDecorationLine: 'underline' },
});
