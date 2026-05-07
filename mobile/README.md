# LiftMap Mobile

Native iOS/Android app for LiftMap, built with Expo Router, React Native, TypeScript, and Supabase.

Core demo flow:

1. Sign up or continue in demo mode.
2. Complete onboarding.
3. Start a workout.
4. Log exercises.
5. Finish the workout.
6. Review the recap.
7. Pick/export/share a 9:16 LiftMap social card.

## Run

```bash
npm run start
```

Then scan the QR code with Expo Go, or press `a` for Android emulator / `i` for iOS simulator on macOS.

From the repo root you can also run:

```bash
npm run mobile
npm run mobile:web
npm run mobile:android
npm run mobile:ios
```

## Supabase Env

For real mobile auth/session sync, add Expo public env vars in this app root:

```bash
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

The app falls back to demo mode when those values are missing.

## Supabase SQL

Run `supabase/schema.sql` in your Supabase SQL editor. It creates:

- Profiles, workout sessions, workout exercises, share cards, private groups, posts, and reactions.
- RLS policies so users manage only their own rows.
- Group read/write policies scoped to group membership.
- Public Storage buckets for `workout-photos` and `share-cards`.

Never put a service role key in the mobile app.

## Routes

- `app/index.tsx`
- `app/auth/login.tsx`
- `app/auth/signup.tsx`
- `app/onboarding.tsx`
- `app/(tabs)/dashboard.tsx`
- `app/(tabs)/start.tsx`
- `app/(tabs)/squad.tsx`
- `app/(tabs)/history.tsx`
- `app/(tabs)/profile.tsx`
- `app/workout/[sessionId]/log.tsx`
- `app/workout/[sessionId]/recap.tsx`
- `app/workout/[sessionId]/share.tsx`
