# LiftMap

LiftMap is a mobile-first gym consistency app inspired by the motivation loop of fitness tracking products: show up, log the work, see proof, and share it.

## Problem

People buy gym memberships but often stop going because progress feels invisible, accountability fades, and workouts do not create a rewarding moment afterward.

## Current MVP

- Auth and onboarding with Supabase.
- Dashboard motivation with weekly goal, streak, membership value, suggested workout, and last workout proof.
- Start Workout flow with curated workout templates.
- Fast exercise logging with suggested exercise chips.
- Workout recap with volume, sets, top lift, and muscle focus.
- Share-card editor with photo and minimal templates, top-lift details, and editable caption.
- History and profile screens.

## Tech Stack

- Next.js App Router for the web shell.
- Expo React Native + Expo Router for the iOS/Android app in `mobile/`.
- TypeScript.
- Supabase Auth, Postgres, and Storage.
- `expo-image-picker`, `expo-sharing`, `expo-media-library`, and `react-native-view-shot` for share-card export.

## Run The Mobile App

```bash
cd mobile
npm install
npm run start
```

Then open with Expo Go, an Android emulator, or an iOS simulator.

Useful scripts from the mobile folder:

```bash
npm run web
npm run android
npm run ios
npm run lint
```

## Environment Variables

Create `mobile/.env.local`:

```bash
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

Never put a Supabase service role key in the mobile app.

## Supabase Setup

Run the mobile schema in Supabase SQL editor:

```bash
mobile/supabase/schema.sql
```

The file creates profiles, workout sessions, workout exercises, share cards, group tables for later, storage buckets, and RLS policies.

## Roadmap

- Improve real-device QA for iOS and Android.
- Persist active workouts after app restart.
- Add real AI recap/caption generation.
- Replace the placeholder muscle map with a proper muscle heatmap.
- Add richer share-card templates.

## Intentionally Postponed

- Squad/social groups.
- Global feed, comments, and leaderboards.
- Real AI recap generation.
- Advanced muscle-map visualization.
