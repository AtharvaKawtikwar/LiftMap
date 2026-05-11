import { User, MapPin, Target, DollarSign, LogOut, ChevronRight } from "lucide-react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { BottomNav } from "./bottom-nav";
import { useNavigate } from "react-router";

export function ProfileScreen() {
  const navigate = useNavigate();

  const profile = {
    name: "Alex Chen",
    email: "alex@example.com",
    gym: "Equinox SoHo",
    monthlyFee: 60,
    weeklyGoal: 4,
    fitnessGoal: "Build Strength",
    visitsThisMonth: 12,
  };

  const costPerWorkout = (profile.monthlyFee / profile.visitsThisMonth).toFixed(2);

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-24">
      <div className="max-w-md mx-auto px-6 pt-12 space-y-6">
        <h1 className="text-white text-3xl">Profile</h1>

        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 bg-gradient-to-br from-[#ff6b35] to-[#ff8c61] rounded-2xl flex items-center justify-center">
            <User className="w-10 h-10 text-white" />
          </div>
          <div>
            <h2 className="text-white text-2xl mb-1">{profile.name}</h2>
            <p className="text-[#888888]">{profile.email}</p>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-white">Gym Details</h3>

          <Card className="p-5 bg-[#141414] border-[#262626]">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-[#262626] rounded-xl flex items-center justify-center">
                <MapPin className="w-5 h-5 text-[#888888]" />
              </div>
              <div className="flex-1">
                <p className="text-[#888888]">Gym</p>
                <p className="text-white">{profile.gym}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-[#888888]" />
            </div>
          </Card>

          <Card className="p-5 bg-[#141414] border-[#262626]">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-[#262626] rounded-xl flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-[#10b981]" />
              </div>
              <div className="flex-1">
                <p className="text-[#888888]">Monthly Fee</p>
                <p className="text-white">${profile.monthlyFee}/month</p>
              </div>
              <ChevronRight className="w-5 h-5 text-[#888888]" />
            </div>
          </Card>

          <Card className="p-5 bg-[#141414] border-[#262626]">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-[#262626] rounded-xl flex items-center justify-center">
                <Target className="w-5 h-5 text-[#ff6b35]" />
              </div>
              <div className="flex-1">
                <p className="text-[#888888]">Weekly Goal</p>
                <p className="text-white">{profile.weeklyGoal}x per week</p>
              </div>
              <ChevronRight className="w-5 h-5 text-[#888888]" />
            </div>
          </Card>
        </div>

        <div className="space-y-3">
          <h3 className="text-white">This Month</h3>

          <div className="grid grid-cols-2 gap-4">
            <Card className="p-5 text-center bg-[#141414] border-[#262626]">
              <div className="text-3xl text-white mb-2">{profile.visitsThisMonth}</div>
              <p className="text-[#888888]">Workouts</p>
            </Card>

            <Card className="p-5 text-center bg-[#141414] border-[#262626]">
              <div className="text-3xl text-[#10b981] mb-2">${costPerWorkout}</div>
              <p className="text-[#888888]">Per Workout</p>
            </Card>
          </div>

          <Card className="p-5 bg-gradient-to-br from-[#10b981]/10 to-[#10b981]/5 border-[#10b981]/20">
            <p className="text-white">
              You've made your membership worth it! 💪
            </p>
            <p className="text-[#888888] mt-2">
              That's ${(profile.visitsThisMonth * parseFloat(costPerWorkout)).toFixed(0)} of value this month
            </p>
          </Card>
        </div>

        <Button
          onClick={() => navigate("/")}
          variant="outline"
          size="lg"
          className="w-full h-14 mt-8 border-[#262626] bg-[#141414] hover:bg-[#1a1a1a] text-white"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </Button>
      </div>

      <BottomNav />
    </div>
  );
}
