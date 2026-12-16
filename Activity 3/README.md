### Activity 3 · Pangasinan Heritage Guide

Julius Cesar O. Mamaril (MIT-25-1-SAS-0137) prepared this offline guide for Activity 3 of MITS02a Advanced Web and Mobile Development, taught by Prof. Arni-Rie Felix Tamayo. Visitors and residents can browse ten places in Pangasinan, search by town or interest, and save stops for a trip.

#### Deliverable 3.1 · Framework choice and setup

React Native with Expo lets the screens, site records and favorites logic share one JavaScript/TypeScript codebase. Expo’s managed tooling made it quick to start without maintaining native projects by hand. Expo Router turns files into routes, so each site opens through a single detail screen keyed by ID. This Linux machine could build an installable Android APK locally without an Apple developer account. Flutter also supports cross-platform development, but choosing it would have meant using Dart instead of the project’s TypeScript toolchain.

##### Setup, step by step

The build used Node 22.23.4, npm 11.21.3, JDK 17.0.21, Android SDK Platform 36, Build-Tools 36.0.0, NDK 27.1.12297006, CMake 3.22.1 and Gradle 9.4.1. The app uses Expo SDK 58, React Native 0.88.2 and React 19.3.0.

1. To recreate the starting point in an empty workspace, scaffold an Expo app. If you already have the submitted source, skip to **Running the project**. The committed `package.json` and `yarn.lock` specify the full dependency set.

   ```sh
   npx create-expo-app pangasinan-heritage-guide --template default@sdk-58
   cd pangasinan-heritage-guide
   ```

2. Install the routing, local storage, feedback, image and font packages. The app uses Newsreader and Source Sans 3.

   ```sh
   npx expo install expo-router @react-native-async-storage/async-storage expo-haptics expo-image expo-font
   npx expo install @expo-google-fonts/newsreader @expo-google-fonts/source-sans-3
   ```

3. Set `main` to `expo-router/entry` in `package.json`. In `app.json`, register `expo-router` and `expo-image` as plugins and set `expo.android.package` to `ph.psu.mamaril.heritageguide`. The routes, shared components and local photographs are organized as shown below.
4. For a local APK build, set `JAVA_HOME` and `ANDROID_HOME` to the JDK and Android SDK directories. With Android command-line tools on `PATH`, install the SDK components:

   ```sh
   sdkmanager --install "platform-tools" "platforms;android-36" "build-tools;36.0.0" "ndk;27.1.12297006" "cmake;3.22.1"
   ```

5. Generate the Android project with `npx expo prebuild --platform android`, then assemble the release using the Gradle wrapper. The exact clean-build commands appear under **Building the APK**. Prebuild generates `android/`; that folder must not be committed.

##### Project structure

Paths are relative to the [development project](pangasinan-heritage-guide/).

| Path | Role |
|---|---|
| `app/_layout.tsx`, `app/index.tsx` | Define the navigation stack and redirect startup to the tabs. |
| `app/tabs/_layout.tsx` | Configure tab navigation for Home, Search and Favorites. |
| `app/tabs/index.tsx`, `app/tabs/search.tsx`, `app/tabs/favorites.tsx` | Render the catalog, search matches and saved sites. |
| `app/site/[id].tsx` | Look up a site by ID and display its details. |
| [src/data/sites.ts](pangasinan-heritage-guide/src/data/sites.ts) | Define the site and contact types and store the ten records. |
| [src/context/FavoritesContext.tsx](pangasinan-heritage-guide/src/context/FavoritesContext.tsx) | Share saved IDs across screens and persist them with AsyncStorage. |
| `src/components/` | Provide reusable site cards, list rows and category badges. |
| `constants/theme.ts` | Define visual styles and category types. |
| `assets/images/sites/` | Supply local photographs referenced by the site records. |

##### Screens

**Home.** The app opens on Home. Browse the ten sites or choose a category to narrow the list. Tap a card to read about the site.

**Detail.** Open a site from Home, Search or Favorites to see its photo, town, categories, description and available contact details. Tap the heart to save or remove it, then go back to the previous list.

**Favorites.** Tap the Favorites tab to revisit saved sites. The app stores their IDs on the device, so the list survives a restart. Tap a saved entry to reopen Detail.

**Search.** Tap Search and type part of a name, category or town. Matching ignores capitalization. For example, `Bolinao` finds places in that town, while `Religious` finds both the basilica and the parish church. Tap a result to open Detail.

##### Data model

Each `Site` has a stable `id`, display `name`, `town` (location), `categories` array, `description` and `image` (a bundled asset reference). An optional `contact` object can contain `place`, `phone`, `website` and `facebook`. A site can belong to more than one category.

| Site | Town or city | Category |
|---|---|---|
| Hundred Islands National Park | Alaminos City | Natural |
| Cape Bolinao Lighthouse | Bolinao | Historical |
| Balungao Hot Spring | Balungao | Natural |
| Minor Basilica of Our Lady of the Rosary of Manaoag | Manaoag | Religious |
| Enchanted Cave | Bolinao | Natural |
| Dagupan City Museum | Dagupan City | Cultural |
| St. James the Great Parish Church | Bolinao | Historical, Religious |
| Tondaligan Blue Beach | Dagupan City | Natural |
| Pangasinan Provincial Capitol | Lingayen | Historical, Cultural |
| Patar Beach | Bolinao | Natural |

##### Running the project

From `Activity 3/`, use the project’s Yarn 4.13.0 version through Corepack:

```sh
cd pangasinan-heritage-guide
corepack enable
yarn install
yarn start
```

Open the development server in an SDK 58-compatible Expo client. The installed APK needs no network at runtime for browsing, search or favorites: the records and photos ship with the app. Opening an external website requires connectivity.

##### Building the APK

From the project root after `yarn install`, run the following instead of starting the development server. `--clean` recreates the generated native directory, so do not keep manual edits there.

```sh
export CI=1 && npx expo prebuild --platform android --no-install --clean
cd android
cat >> gradle.properties <<'EOF'
org.gradle.jvmargs=-Xmx4096m -XX:MaxMetaspaceSize=1024m
org.gradle.parallel=true
org.gradle.workers.max=4
EOF
./gradlew :app:assembleRelease \
  -PreactNativeArchitectures=arm64-v8a \
  --no-daemon --console=plain
```

Gradle writes `android/app/build/outputs/apk/release/app-release.apk` relative to the project root. The submitted copy is named `Pangasinan-Heritage-Guide.apk`.

#### Deliverable 3.2 · Mobile app

- [React Native development project](pangasinan-heritage-guide/)
- [Download the Android APK](apk/Pangasinan-Heritage-Guide.apk) · `ph.psu.mamaril.heritageguide` · version 1.0.0 (code 1) · 66,903,541 bytes (about 64 MiB)

Use a 64-bit ARM Android device (`arm64-v8a`) running Android 7.0 or later (minimum API 24, target API 36). The release APK is **signed with the Android debug keystore**. This is suitable for installation and classroom review, not for Play Store distribution.

To check offline behavior, open the installed app in airplane mode, search for `Bolinao`, save Cape Bolinao Lighthouse, then close and reopen the app. The lighthouse should still appear in Favorites.
