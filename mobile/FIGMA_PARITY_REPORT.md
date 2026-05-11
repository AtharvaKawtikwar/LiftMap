# LiftMap Figma Parity Report

The prompt references `design-reference/figma-make/`; in this workspace the exported Figma Make source is available at `figma-make/`. The mobile app translates those web React/Tailwind screens into Expo React Native while preserving the existing Supabase, Expo Router, workout, and share/export logic.

## Login
- Figma reference file used: `figma-make/src/app/components/liftmap/login.tsx`
- Mobile files changed: `mobile/app/auth/login.tsx`, `mobile/app/auth/signup.tsx`
- What was matched: Centered dark auth layout, orange rounded-square dumbbell logo, LiftMap title, tagline, dark bordered inputs, orange primary CTA, and muted auth-switch text.
- What could not be matched exactly: Web hover states and browser input behavior do not exist in native; signup remains a separate Expo route rather than a single internal toggle.
- Remaining differences: Login includes demo-mode and inline error handling to preserve app functionality.
- How to test: Open `/auth/login`, sign in with Supabase credentials or demo mode, then open `/auth/signup` and verify the same visual system.

## Onboarding
- Figma reference file used: `figma-make/src/app/components/liftmap/onboarding.tsx`
- Mobile file changed: `mobile/app/onboarding.tsx`
- What was matched: Top progress bar, step counter, dark background, question/subtitle hierarchy, 2x/3x/4x/5x square goal cards, emoji fitness-goal cards, and orange Continue/Get Started CTA.
- What could not be matched exactly: Web card click transitions and hover states were translated to native press states.
- Remaining differences: The app keeps the real `FitnessGoal` enum values while showing Figma-style labels.
- How to test: Create an account or enter demo mode, walk through all 4 onboarding steps, and confirm profile values save.

## Dashboard
- Figma reference file used: `figma-make/src/app/components/liftmap/dashboard.tsx`
- Mobile files changed: `mobile/app/(tabs)/dashboard.tsx`, `mobile/components/dashboard/*`
- What was matched: Greeting order, orange gradient Current Streak card, This Week progress block, standalone orange Start Today's Workout CTA, two-card stat grid, Suggested Next Workout card, and Last Workout card.
- What could not be matched exactly: The web export uses hover transitions; mobile uses press feedback only.
- Remaining differences: Values come from live Supabase/local state instead of the Figma sample data.
- How to test: Open Home after onboarding and verify streak, weekly progress, cost, visits, suggested workout, and last workout render from workout history.

## Start Workout
- Figma reference file used: `figma-make/src/app/components/liftmap/start-workout.tsx`
- Mobile files changed: `mobile/app/(tabs)/start.tsx`, `mobile/components/workout/WorkoutTypeSelector.tsx`, `mobile/components/workout/WorkoutTemplatePreview.tsx`, `mobile/components/workout/TemplateExerciseCard.tsx`
- What was matched: Header row with chevron, vertical workout type cards, emoji icon boxes, orange selected card state, selected dot, simple Template Preview card, and Start with Template / Start Empty Workout CTA stack.
- What could not be matched exactly: The mobile app keeps the current selected type initialized for faster testing.
- Remaining differences: Templates use the real exercise library rather than Figma sample arrays.
- How to test: Open Start, select each workout type, verify template visibility, then start empty and template sessions.

## Active Workout
- Figma reference file used: `figma-make/src/app/components/liftmap/active-workout.tsx`
- Mobile files changed: `mobile/app/workout/[sessionId]/log.tsx`, `mobile/components/workout/ExerciseForm.tsx`, `mobile/components/workout/SuggestedExerciseChips.tsx`, `mobile/components/workout/LiveLiftMapPreview.tsx`, `mobile/components/workout/ExerciseList.tsx`, `mobile/components/workout/WorkoutSummaryBar.tsx`, `mobile/components/workout/WorkoutTimer.tsx`
- What was matched: Fixed dark top workout header, chevron back action, timer/volume/sets summary row, orange LiftMap-building card, compact quick-add chips, dark Add Exercise card, large gym-friendly inputs, logged exercise cards, and bottom finish area.
- What could not be matched exactly: Figma supports adding/editing multiple sets inside each exercise card; the current app data model logs one aggregate sets/reps/weight entry per exercise, so the UI preserves that flow.
- Remaining differences: Exercise deletion is not shown because the existing `WorkoutContext` does not expose delete behavior.
- How to test: Start a workout, tap a quick chip, enter kg, add manually, verify preview totals update, then finish.

## Workout Complete
- Figma reference file used: `figma-make/src/app/components/liftmap/workout-complete.tsx`
- Mobile files changed: `mobile/app/workout/[sessionId]/recap.tsx`, `mobile/components/recap/WorkoutStats.tsx`, `mobile/components/recap/MuscleFocusCard.tsx`
- What was matched: Centered celebratory success icon, large Workout Complete title, dark gradient recap stats card, separate Top Lift card, orange-tinted quote card, and strong Create Share Card CTA.
- What could not be matched exactly: Web confetti/motion was not copied because the current Expo app does not include those dependencies and this pass avoids new dependencies.
- Remaining differences: Streak and stats are real app values; no fake Figma values are hardcoded.
- How to test: Finish a workout and verify duration, streak, total kg, total sets, top lift, muscle focus, quote, and share CTA.

## Share Card
- Figma reference file used: `figma-make/src/app/components/liftmap/share-card.tsx`
- Mobile files changed: `mobile/app/workout/[sessionId]/share.tsx`, `mobile/components/recap/ShareCardPhoto.tsx`, `mobile/components/recap/ShareCardMinimal.tsx`, `mobile/components/recap/ShareCardMuscleMap.tsx`
- What was matched: Header row, pill template selector ordered Minimal/Photo/Muscle, centered vertical 9:16 card preview, dark gradient card style, orange top-lift block, volume row, LiftMap branding, and two-column Save/Share action row.
- What could not be matched exactly: Native screenshot/export uses `react-native-view-shot`, MediaLibrary, and Sharing APIs rather than browser download/share behavior.
- Remaining differences: Caption editing and Pick Photo controls are kept as app functionality even though the Figma export is more minimal.
- How to test: Open recap -> Create Share Card, switch templates, pick a photo, edit caption, save to media library, and open native share sheet.

## History
- Figma reference file used: `figma-make/src/app/components/liftmap/history.tsx`
- Mobile file changed: `mobile/app/(tabs)/history.tsx`
- What was matched: Simple History title, pill filters, dark workout cards, date row with calendar icon, optional card thumbnail, three compact stats, and top-lift footer row.
- What could not be matched exactly: The Figma sample data is replaced by real `completedSessions`.
- Remaining differences: Cards are pressable to view recap instead of showing a separate web-only click affordance.
- How to test: Finish multiple workouts, open History, filter All/Push/Pull/Legs, tap a workout card, and confirm recap opens.

## Profile
- Figma reference file used: `figma-make/src/app/components/liftmap/profile.tsx`
- Mobile file changed: `mobile/app/(tabs)/profile.tsx`
- What was matched: Profile title, gradient avatar block, identity row, Gym Details section, dark icon rows with chevrons, This Month stat grid, green membership-value callout, and outline sign-out button.
- What could not be matched exactly: Figma shows static data and no edit form; the mobile app preserves profile editing with a collapsible edit section.
- Remaining differences: Uses `₹` and live monthly fee/visit values instead of Figma `$` sample values.
- How to test: Open Profile, edit profile fields, save, confirm values update, then sign out.

## Bottom Navigation
- Figma reference file used: `figma-make/src/app/components/liftmap/bottom-nav.tsx`
- Mobile files changed: `mobile/app/(tabs)/_layout.tsx`, `mobile/components/layout/BottomTabIcon.tsx`
- What was matched: Dark bottom bar, strong top border, Home/Start/History/Profile only, inactive gray icon+label, active orange state, and prominent 56x56 orange Start circle.
- What could not be matched exactly: Expo Router owns tab layout mechanics; the visual treatment is translated through native tab options.
- Remaining differences: The old Squad route file still exists but is hidden from tabs.
- How to test: Navigate between tabs and confirm only Home, Start, History, and Profile are visible.
