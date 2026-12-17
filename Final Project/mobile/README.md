# PanHeritage Mobile (React Native · Expo SDK 58)

This is the tourist app. It has bottom tabs **Home** and **Search**, and each tab opens a **Site detail** screen. Colours mirror Activity 1's tokens (`src/theme/tokens.ts`).

```bash
npm install
npx expo start                    # scan the QR with Expo Go, or press a / i / w
npx tsc --noEmit                  # type-check
npx expo export --platform web    # same bundle check as CI
```

**API address:** `src/services/api.ts` uses:

- `EXPO_PUBLIC_API_BASE` when it is set (use your computer's LAN IP for a real phone, e.g. `http://192.168.1.20:4000`);
- otherwise `http://10.0.2.2:4000` on the Android emulator;
- otherwise `http://localhost:4000`.

When the API is unreachable, the app shows the bundled copy of `api/src/data/heritage-sites.json` and an "Offline copy" notice.

All logic (HTTP client, repository with offline fallback, search, date formatting) comes from `../shared/heritage-core.js`, which Metro resolves via `watchFolders` in `metro.config.js`.
