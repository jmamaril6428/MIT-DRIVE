# Activity 5 — SmartCrop: On-Device Plant Disease Classification

**Student:** Julius Cesar O. Mamaril — MIT-25-1-SAS-0137  
**Course:** MITS02a — Advanced Web and Mobile Development  
**Instructor:** Prof. Arni-Rie Felix Tamayo

## Folder Layout
```
Activity 5/
├── README.md
├── 2026 Activity 5.pdf
├── smartcrop_app/              ← React Native (Expo) source code
│   ├── app/                    ← expo-router screens (home / capture / result / about)
│   ├── lib/classifier.ts       ← TFLite loader + inference pipeline
│   ├── data/labels.ts          ← 38-class label list
│   ├── data/recommendations.ts ← offline disease-management guidance
│   ├── models/README.md        ← how to download plant_disease.tflite
│   ├── package.json / app.json / babel.config.js / tsconfig.json
│   └── README.md
└── Screenshots/                ← app UI screenshots
    ├── 01_home.png
    ├── 02_camera_capture.png
    ├── 03_result_disease.png   ← Tomato — Late blight (action-needed banner)
    ├── 04_result_healthy.png   ← Apple — Healthy
    └── 05_about.png
```

## Deliverables mapping

| Required feature | Where it lives |
|---|---|
| **Camera capture and image processing** | `smartcrop_app/app/capture.tsx` (expo-camera + framing reticle, haptic shutter) → `lib/classifier.ts` (expo-image-manipulator resize 224×224, Float32 normalization) |
| **On-device disease classification** | `smartcrop_app/lib/classifier.ts` using **react-native-fast-tflite**; model file `assets/models/plant_disease.tflite` (see `models/README.md`) |
| **Results display** | `smartcrop_app/app/result.tsx` — severity banner, plant/disease title, confidence bar, top-3 alternatives |
| **Actionable guidance (optional)** | `smartcrop_app/data/recommendations.ts` — offline-cached disease-management guidance bundled with the app (no cloud LLM call, preserves offline requirement) |

## Model

Rishit Dagli's PlantVillage TensorFlow Lite model (38 classes):  
<https://www.kaggle.com/models/rishitdagli/plant-disease/tfLite>

- Input:  Float32 tensor `[1, 224, 224, 3]`, normalized 0..1
- Output: Float32 tensor `[1, 38]` (softmax probabilities)
- Size:   ~5 MB (quantized), bundled into the APK/IPA for offline inference

The `.tflite` binary is not committed to Git (Kaggle terms require individual
download). Follow `smartcrop_app/models/README.md` to place it at
`smartcrop_app/assets/models/plant_disease.tflite` before building.

## Build & run

```bash
cd "Activity 5/smartcrop_app"
yarn install
# ... place plant_disease.tflite per models/README.md ...
yarn expo prebuild
yarn expo run:android      # or run:ios on macOS
```

TFLite requires a native build — it does not run in Expo Go. The web/preview
variant uses `classifyDemo()` in `lib/classifier.ts` so the UI flow can be
demonstrated without the native runtime.

## Offline guarantee

- No `fetch` / `XMLHttpRequest` / websocket calls in the source tree.
- Model + labels + recommendations ship inside the app bundle.
- Only external resources at run time: camera, photo library, local filesystem
  (via Expo modules).
