# LiftMap Project Context

LiftMap is a Strava-inspired gym consistency app for web, iOS, and Android.

The goal is to help people who buy gym subscriptions but stop going. The app motivates users by turning every gym session into a beautiful shareable workout card with stats, muscle heatmap, streak, and cost-per-workout.

## Tech Stack

- Next.js App Router for the web app
- Expo Router + React Native for the native mobile app in `mobile/`
- TypeScript
- Tailwind CSS
- shadcn/ui
- Supabase Auth
- Supabase Postgres
- Supabase Storage
- Gemini API
- html2canvas
- Recharts
- expo-image-picker, expo-sharing, react-native-view-shot for native share-card capture

## Core V1 Features

1. User signup/login
2. Onboarding with gym name, monthly fee, weekly goal, fitness goal
3. Dashboard showing weekly progress, cost per workout, streak, monthly volume
4. Start workout session
5. Log exercises
6. Finish workout
7. Generate recap
8. Show muscle heatmap
9. Generate shareable workout card
10. Download/share workout card as PNG

## Design Direction

Mobile-first, now with a dedicated Expo app.
Dark theme.
Premium fitness feel.
Large stats.
Rounded cards.
Orange/green accent.
Minimal forms.
Main product magic moment: post-workout share card.

## Main Routes

Web:

/
 /auth/login
 /auth/signup
 /onboarding
 /dashboard
 /workout/start
 /workout/[sessionId]/log
 /workout/[sessionId]/recap
 /history
 /profile

Mobile:

mobile/app/index
mobile/app/auth/login
mobile/app/auth/signup
mobile/app/onboarding
mobile/app/(tabs)/dashboard
mobile/app/(tabs)/start
mobile/app/(tabs)/squad
mobile/app/(tabs)/history
mobile/app/(tabs)/profile
mobile/app/workout/[sessionId]/log
mobile/app/workout/[sessionId]/recap
mobile/app/workout/[sessionId]/share

Mobile Supabase setup lives in `mobile/supabase/schema.sql`.
Mobile env vars are `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.

## Important Rule

Build step by step.
Do not overbuild social features in V1.
No full social feed, no gym owner dashboard, no payment integration in V1.
