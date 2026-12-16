# TFLite model

The SmartCrop app expects a TensorFlow Lite model at:

```
assets/models/plant_disease.tflite
```

It is **not committed** to the repo because Kaggle terms require users to download
models through their own account.

## Steps (one-time)

1. Sign in to Kaggle and open:  
   <https://www.kaggle.com/models/rishitdagli/plant-disease/tfLite>
2. Download the TFLite variant (file name may be `model.tflite` or
   `plant-disease-model.tflite`).
3. Rename it to `plant_disease.tflite` and place it in:  
   `smartcrop_app/assets/models/plant_disease.tflite`
4. Run the app:
   ```bash
   cd smartcrop_app
   yarn install
   yarn expo run:android     # requires Android Studio + physical device/emulator
   # or
   yarn expo run:ios         # requires macOS + Xcode
   ```

In `app/result.tsx`, swap `classifyDemo(uri)` → `classifyImage(uri)` (imported from
`lib/classifier.ts`) to use the real on-device TFLite runtime. The default
`classifyDemo` path lets the UI be demonstrated in the web preview without
the native TFLite runtime available.

## Model summary

| Field | Value |
|---|---|
| Source | Rishit Dagli's PlantVillage TFLite model |
| Input  | Float32 tensor [1, 224, 224, 3], values 0..1 |
| Output | Float32 tensor [1, 38] (softmax probabilities) |
| Classes | 38 plant–disease pairs (see `data/labels.ts`) |
| Size | ~5 MB (quantized) |
