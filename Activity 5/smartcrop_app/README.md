# SmartCrop — On-Device Plant Disease Classification

**Student:** Julius Cesar O. Mamaril — MIT-25-1-SAS-0137  
**Course:** MITS02a — Advanced Web and Mobile Development  
**Instructor:** Prof. Arni-Rie Felix Tamayo

A React Native (Expo) mobile application that classifies plant leaf diseases **entirely on
the device**, using a TensorFlow Lite model from Kaggle. Designed for farmers in areas with
intermittent connectivity: once installed, the app never requires a network connection.

## Features

| Required feature | Implementation |
|---|---|
| **Camera capture and image processing** | `expo-camera` live preview with framing reticle, haptic-tapped shutter; `expo-image-manipulator` resizes to 224×224 and normalizes to Float32 |
| **On-device disease classification** | `react-native-fast-tflite` runs the bundled `plant_disease.tflite` model; inference stays entirely on the device |
| **Results display** | Severity banner, plant/disease title, confidence bar, and top-3 alternative predictions |
| **Actionable guidance (optional)** | Offline-cached disease-management recommendations (`data/recommendations.ts`) — sourced from agricultural extension references, bundled in the app so guidance works without any cloud LLM |
| Gallery import | `expo-image-picker` — classify any leaf photo already on the device |

## Architecture

```
┌─────────────┐    ┌───────────────┐    ┌──────────────┐    ┌──────────────┐
│ Camera /    │───▶│ Resize to    │───▶│ TFLite       │───▶│ Results +    │
│ Gallery     │    │ 224×224 RGB  │    │ (fast-tflite)│    │ Guidance     │
└─────────────┘    └───────────────┘    └──────────────┘    └──────────────┘
   expo-camera       expo-image-manipulator    native TFLite        React Native UI
```

**Model:** <https://www.kaggle.com/models/rishitdagli/plant-disease/tfLite>  
**Classes:** 38 plant–disease pairs (PlantVillage); see `data/labels.ts`.  
**Input/Output:** Float32 [1, 224, 224, 3] in, Float32 [1, 38] softmax out.

## Project layout

```
smartcrop_app/
├── app/                 # expo-router screens
│   ├── _layout.tsx
│   ├── index.tsx        # Home
│   ├── capture.tsx      # Camera
│   ├── result.tsx       # Diagnosis + recommendations
│   └── about.tsx
├── lib/
│   └── classifier.ts    # TFLite loader + classifyImage() + classifyDemo()
├── data/
│   ├── labels.ts        # 38-class label list
│   └── recommendations.ts
├── models/
│   └── README.md        # how to download and place plant_disease.tflite
├── app.json
├── babel.config.js
├── package.json
└── tsconfig.json
```

## Build & run

```bash
cd smartcrop_app
yarn install

# 1. Download the TFLite model from Kaggle and place it at:
#    assets/models/plant_disease.tflite
#    (see models/README.md for exact steps)

# 2. In app/result.tsx swap classifyDemo → classifyImage

# 3. Run on device (TFLite requires native build — no Expo Go)
yarn expo prebuild
yarn expo run:android     # or run:ios on macOS
```

> The repo ships `classifyDemo()` as the default so the UI can be demonstrated
> in the web preview without the native TFLite runtime. On a real device the
> project is switched to `classifyImage()` which uses the bundled TFLite model.

## Offline guarantee

- No `fetch`, `XMLHttpRequest`, or websocket call in the source tree.
- The model file, 38-class label list, and recommendation dictionary are all bundled
  in the APK / IPA at build time.
- The only external resources at run time are the camera, photo library, and local file
  system (via Expo modules).
