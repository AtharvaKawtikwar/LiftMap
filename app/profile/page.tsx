'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronRight, IndianRupee, MapPin, Target, User } from 'lucide-react';

import { AppButton } from '@/components/liftmap/common/AppButton';
import { AppCard } from '@/components/liftmap/common/AppCard';
import { ScreenContainer } from '@/components/liftmap/common/ScreenContainer';
import { CenteredLoader } from '@/components/liftmap/layout/CenteredLoader';
import { TabScreen } from '@/components/liftmap/layout/TabScreen';
import { useAuth } from '@/contexts/AuthContext';
import { useWorkout } from '@/contexts/WorkoutContext';
import { calculateCostPerWorkout, countWorkoutsThisMonth } from '@/lib/liftmap/calculations';
import { fitnessGoalLabels } from '@/lib/liftmap/constants';
import type { FitnessGoal } from '@/lib/liftmap/types';

const goals = Object.keys(fitnessGoalLabels) as FitnessGoal[];

export default function ProfilePage() {
  const router = useRouter();
  const { profile, signOut, upsertProfile, user, loading, isDemoMode, session } = useAuth();
  const { completedSessions, loadCompletedSessions } = useWorkout();
  const [fullName, setFullName] = useState(profile?.full_name ?? '');
  const [gymName, setGymName] = useState(profile?.gym_name ?? '');
  const [monthlyFee, setMonthlyFee] = useState(profile?.monthly_fee ? String(profile.monthly_fee) : '');
  const [weeklyGoal, setWeeklyGoal] = useState(profile?.weekly_goal ? String(profile.weekly_goal) : '4');
  const [fitnessGoal, setFitnessGoal] = useState<FitnessGoal>(profile?.fitness_goal ?? 'stay_consistent');
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!loading && !isDemoMode && !session) {
      router.replace('/auth/login');
      return;
    }
    if (!loading && !isDemoMode && !profile) {
      router.replace('/onboarding');
    }
  }, [isDemoMode, loading, profile, router, session]);

  useEffect(() => {
    loadCompletedSessions().catch(() => null);
  }, [loadCompletedSessions]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFullName(profile?.full_name ?? '');
    setGymName(profile?.gym_name ?? '');
    setMonthlyFee(profile?.monthly_fee ? String(profile.monthly_fee) : '');
    setWeeklyGoal(profile?.weekly_goal ? String(profile.weekly_goal) : '4');
    setFitnessGoal(profile?.fitness_goal ?? 'stay_consistent');
  }, [profile]);

  async function handleSave() {
    setSaving(true);
    try {
      await upsertProfile({
        full_name: fullName.trim() || null,
        gym_name: gymName.trim() || null,
        monthly_fee: monthlyFee ? Number(monthlyFee) : null,
        weekly_goal: weeklyGoal ? Number(weeklyGoal) : 4,
        fitness_goal: fitnessGoal,
      });
      setEditing(false);
      window.alert('Profile saved. Your LiftMap setup is updated.');
    } catch (error) {
      window.alert(`Could not save profile: ${error instanceof Error ? error.message : 'Try again in a moment.'}`);
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    try {
      await signOut();
      router.replace('/auth/login');
    } catch (error) {
      window.alert(`Could not log out: ${error instanceof Error ? error.message : 'Try again in a moment.'}`);
    }
  }

  const visitsThisMonth = countWorkoutsThisMonth(completedSessions);
  const costPerWorkout = calculateCostPerWorkout(profile?.monthly_fee, visitsThisMonth);
  const nextTarget = profile?.monthly_fee && visitsThisMonth > 0 ? Math.ceil(profile.monthly_fee / 250) : 0;
  const visitsToTarget = Math.max(0, nextTarget - visitsThisMonth);
  const displayName = profile?.full_name ?? 'Atharva';
  const displayEmail = user?.email ?? 'atharva@liftmap.app';
  const displayGym = profile?.gym_name ?? 'No gym set';
  const displayGoal = profile?.fitness_goal ? fitnessGoalLabels[profile.fitness_goal] : 'Stay consistent';
  const displayWeeklyGoal = profile?.weekly_goal ?? 4;

  if (loading) {
    return <CenteredLoader label="Loading profile" />;
  }

  return (
    <TabScreen>
      <ScreenContainer>
        <h1 className="text-[32px] font-bold tracking-[-0.05em] text-white">Profile</h1>

        <div className="mb-0.5 flex items-center gap-[14px]">
          <div className="flex size-20 items-center justify-center rounded-[22px] bg-[linear-gradient(135deg,#ff6b35_0%,#ff8c61_100%)]">
            <User className="text-white" size={34} />
          </div>
          <div className="flex-1">
            <div className="text-[25px] font-bold text-white">{displayName}</div>
            <div className="mt-1 text-[14px] text-[#888888]">{displayEmail}</div>
          </div>
        </div>

        <div className="space-y-[10px]">
          <h2 className="text-[18px] font-bold text-white">Gym Details</h2>
          <InfoRow icon={<MapPin className="text-[#888888]" size={20} />} label="Gym" value={displayGym} />
          <InfoRow icon={<IndianRupee className="text-[#10b981]" size={20} />} label="Monthly Fee" value={profile?.monthly_fee ? `₹${Math.round(profile.monthly_fee)}/month` : 'Not set'} />
          <InfoRow icon={<Target className="text-[#ff6b35]" size={20} />} label="Weekly Goal" value={`${displayWeeklyGoal}x per week`} />
          <InfoRow icon={<User className="text-[#888888]" size={20} />} label="Fitness Goal" value={displayGoal} />
        </div>

        <div className="space-y-[10px]">
          <h2 className="text-[18px] font-bold text-white">This Month</h2>
          <div className="grid grid-cols-2 gap-[14px]">
            <AppCard className="items-center text-center">
              <div className="text-[31px] font-bold text-white">{visitsThisMonth}</div>
              <div className="mt-1 text-[13px] text-[#888888]">Workouts</div>
            </AppCard>
            <AppCard className="items-center text-center">
              <div className="text-[31px] font-bold text-[#10b981]">₹{costPerWorkout > 0 ? Math.round(costPerWorkout) : 0}</div>
              <div className="mt-1 text-[13px] text-[#888888]">Per Workout</div>
            </AppCard>
          </div>
          <AppCard className="border-[rgba(16,185,129,0.24)] bg-[rgba(16,185,129,0.12)]">
            <div className="text-[15px] font-bold text-white">
              {visitsThisMonth > 0 ? "You've made your membership worth it." : 'Log your first monthly visit to calculate gym value.'}
            </div>
            <div className="mt-2 text-[13px] leading-[19px] text-[#888888]">
              {visitsThisMonth > 0 && visitsToTarget > 0
                ? `${visitsToTarget} more visits can bring it below ₹250.`
                : visitsThisMonth > 0
                  ? 'You are already under ₹250 per workout.'
                  : `${displayGoal} starts with one workout.`}
            </div>
          </AppCard>
        </div>

        <AppButton onClick={() => setEditing((value) => !value)} title={editing ? 'Cancel Edit' : 'Edit Profile'} variant="secondary" />

        {editing ? (
          <AppCard className="space-y-[14px]">
            <h2 className="text-[18px] font-bold text-white">Edit Profile</h2>
            <input className="min-h-[54px] rounded-xl border border-[#262626] bg-[#1a1a1a] px-[14px] text-[15px] text-white outline-none" onChange={(event) => setFullName(event.target.value)} placeholder="Full name" value={fullName} />
            <input className="min-h-[54px] rounded-xl border border-[#262626] bg-[#1a1a1a] px-[14px] text-[15px] text-white outline-none" onChange={(event) => setGymName(event.target.value)} placeholder="Gym name" value={gymName} />
            <div className="grid grid-cols-2 gap-[10px]">
              <input className="min-h-[54px] rounded-xl border border-[#262626] bg-[#1a1a1a] px-[14px] text-[15px] text-white outline-none" inputMode="numeric" onChange={(event) => setMonthlyFee(event.target.value)} placeholder="Monthly fee" value={monthlyFee} />
              <input className="min-h-[54px] rounded-xl border border-[#262626] bg-[#1a1a1a] px-[14px] text-[15px] text-white outline-none" inputMode="numeric" onChange={(event) => setWeeklyGoal(event.target.value)} placeholder="Weekly goal" value={weeklyGoal} />
            </div>
            <div className="flex flex-wrap gap-2">
              {goals.map((goal) => (
                <button
                  key={goal}
                  className={`rounded-full px-3 py-2 text-[12px] font-bold ${
                    fitnessGoal === goal ? 'bg-[#ff6b35] text-white' : 'bg-[#1a1a1a] text-[#888888]'
                  }`}
                  onClick={() => setFitnessGoal(goal)}
                  type="button"
                >
                  {fitnessGoalLabels[goal]}
                </button>
              ))}
            </div>
            <AppButton loading={saving} onClick={handleSave} title="Save Profile" />
          </AppCard>
        ) : null}

        <AppButton className="border-[#5c1f1f]" onClick={handleLogout} title="Sign Out" variant="secondary" />
      </ScreenContainer>
    </TabScreen>
  );
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <AppCard className="flex flex-row items-center gap-[14px] p-[18px]">
      <div className="flex size-[42px] items-center justify-center rounded-xl bg-[#262626]">{icon}</div>
      <div className="flex-1">
        <div className="text-[13px] text-[#888888]">{label}</div>
        <div className="mt-1 text-[15px] font-bold text-white">{value}</div>
      </div>
      <ChevronRight className="text-[#888888]" size={20} />
    </AppCard>
  );
}
