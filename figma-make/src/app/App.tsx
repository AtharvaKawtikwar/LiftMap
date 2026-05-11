import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { LoginScreen } from "./components/liftmap/login";
import { OnboardingScreen } from "./components/liftmap/onboarding";
import { DashboardScreen } from "./components/liftmap/dashboard";
import { StartWorkoutScreen } from "./components/liftmap/start-workout";
import { ActiveWorkoutScreen } from "./components/liftmap/active-workout";
import { WorkoutCompleteScreen } from "./components/liftmap/workout-complete";
import { ShareCardScreen } from "./components/liftmap/share-card";
import { HistoryScreen } from "./components/liftmap/history";
import { ProfileScreen } from "./components/liftmap/profile";

export default function App() {
  return (
    <div className="dark min-h-screen bg-[#0a0a0a]">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginScreen />} />
          <Route path="/onboarding" element={<OnboardingScreen />} />
          <Route path="/dashboard" element={<DashboardScreen />} />
          <Route path="/start-workout" element={<StartWorkoutScreen />} />
          <Route path="/active-workout" element={<ActiveWorkoutScreen />} />
          <Route path="/workout-complete" element={<WorkoutCompleteScreen />} />
          <Route path="/share-card" element={<ShareCardScreen />} />
          <Route path="/history" element={<HistoryScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
