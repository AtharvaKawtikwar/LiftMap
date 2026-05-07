export type RootStackParamList = {
  index: undefined;
  onboarding: undefined;
  'auth/login': undefined;
  'auth/signup': undefined;
  '(tabs)': undefined;
  'workout/[sessionId]/log': { sessionId: string };
  'workout/[sessionId]/recap': { sessionId: string };
  'workout/[sessionId]/share': { sessionId: string };
};
