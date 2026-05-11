import { useNavigate } from "react-router";
import { Flame, TrendingUp, Calendar, Dumbbell } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Progress } from "../ui/progress";
import { BottomNav } from "./bottom-nav";

export function DashboardScreen() {
  const navigate = useNavigate();
  const userName = "Alex";
  const currentStreak = 5;
  const weeklyGoal = 4;
  const workoutsThisWeek = 3;
  const monthlyFee = 60;
  const workoutsThisMonth = 12;
  const costPerWorkout = (monthlyFee / workoutsThisMonth).toFixed(2);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  const weeklyProgress = (workoutsThisWeek / weeklyGoal) * 100;

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-24">
      <div className="max-w-md mx-auto px-6 pt-12 space-y-6">
        <div>
          <h1 className="text-white text-3xl mb-1">
            {getGreeting()}, {userName}
          </h1>
          <p className="text-[#888888]">Ready to train?</p>
        </div>

        <Card className="bg-gradient-to-br from-[#ff6b35] to-[#ff8c61] border-0 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Flame className="w-6 h-6 text-white" />
              <span className="text-white text-lg">Current Streak</span>
            </div>
            <div className="text-white text-4xl">{currentStreak}</div>
          </div>
          <p className="text-white/90">Keep it going! You're on fire 🔥</p>
        </Card>

        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-white">This Week</h3>
            <span className="text-[#888888]">
              {workoutsThisWeek}/{weeklyGoal} workouts
            </span>
          </div>
          <Progress value={weeklyProgress} className="bg-[#262626]" />
          {workoutsThisWeek < weeklyGoal && (
            <p className="text-[#888888] mt-2">
              {weeklyGoal - workoutsThisWeek} more to hit your goal
            </p>
          )}
        </div>

        <Button
          onClick={() => navigate("/start-workout")}
          className="w-full h-16 bg-[#ff6b35] hover:bg-[#ff6b35]/90 text-white shadow-lg shadow-[#ff6b35]/20"
          size="lg"
        >
          <Dumbbell className="w-6 h-6" />
          Start Today's Workout
        </Button>

        <div className="grid grid-cols-2 gap-4">
          <Card className="p-5 space-y-2 bg-[#141414] border-[#262626]">
            <TrendingUp className="w-6 h-6 text-[#ff6b35]" />
            <div className="text-3xl text-white">${costPerWorkout}</div>
            <p className="text-[#888888]">Per workout</p>
          </Card>

          <Card className="p-5 space-y-2 bg-[#141414] border-[#262626]">
            <Calendar className="w-6 h-6 text-[#10b981]" />
            <div className="text-3xl text-white">{workoutsThisMonth}</div>
            <p className="text-[#888888]">This month</p>
          </Card>
        </div>

        <div>
          <h3 className="text-white mb-3">Suggested Next Workout</h3>
          <Card
            onClick={() => navigate("/start-workout")}
            className="p-5 bg-[#141414] border-[#262626] cursor-pointer hover:border-[#ff6b35]/50 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-white text-lg mb-1">Push Day</h4>
                <p className="text-[#888888]">Chest, Shoulders, Triceps</p>
              </div>
              <div className="w-10 h-10 bg-[#ff6b35]/10 rounded-full flex items-center justify-center">
                <Dumbbell className="w-5 h-5 text-[#ff6b35]" />
              </div>
            </div>
          </Card>
        </div>

        <div>
          <h3 className="text-white mb-3">Last Workout</h3>
          <Card className="p-5 bg-[#141414] border-[#262626]">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h4 className="text-white text-lg">Pull Day</h4>
                <p className="text-[#888888]">2 days ago</p>
              </div>
              <div className="text-right">
                <div className="text-white">45 min</div>
                <div className="text-[#888888]">8 sets</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-[#262626] rounded-full h-2">
                <div className="w-full h-full bg-[#10b981] rounded-full" />
              </div>
              <span className="text-[#888888]">12,450 lbs</span>
            </div>
          </Card>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
