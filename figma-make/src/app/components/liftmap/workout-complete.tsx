import { useNavigate, useLocation } from "react-router";
import { Flame, TrendingUp, Hash, Timer, Sparkles } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { motion } from "motion/react";
import confetti from "canvas-confetti";
import { useEffect } from "react";

export function WorkoutCompleteScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { workoutType, duration, totalVolume, totalSets, topLift } = location.state || {};

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    return `${mins} min`;
  };

  useEffect(() => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#ff6b35", "#10b981", "#ffffff"],
    });
  }, []);

  const currentStreak = 6;
  const muscles = workoutType === "push" ? "Chest, Shoulders, Triceps" : "Back, Biceps";

  return (
    <div className="min-h-screen bg-[#0a0a0a] px-6 py-12">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="max-w-md mx-auto space-y-6"
      >
        <div className="text-center space-y-3">
          <div className="w-20 h-20 bg-[#10b981] rounded-full flex items-center justify-center mx-auto shadow-lg shadow-[#10b981]/30">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-white text-4xl">Workout Complete!</h1>
          <p className="text-[#888888] text-lg">Another great session 💪</p>
        </div>

        <Card className="p-6 bg-gradient-to-br from-[#141414] to-[#1a1a1a] border-[#262626]">
          <div className="text-center mb-4">
            <h3 className="text-white text-xl mb-1 capitalize">{workoutType} Day</h3>
            <p className="text-[#888888]">{muscles}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-[#0a0a0a] rounded-xl">
              <Timer className="w-6 h-6 text-[#888888] mx-auto mb-2" />
              <div className="text-2xl text-white mb-1">{formatTime(duration)}</div>
              <div className="text-[#888888]">Duration</div>
            </div>

            <div className="text-center p-4 bg-[#0a0a0a] rounded-xl">
              <Flame className="w-6 h-6 text-[#ff6b35] mx-auto mb-2" />
              <div className="text-2xl text-white mb-1">{currentStreak}</div>
              <div className="text-[#888888]">Day Streak</div>
            </div>

            <div className="text-center p-4 bg-[#0a0a0a] rounded-xl">
              <TrendingUp className="w-6 h-6 text-[#10b981] mx-auto mb-2" />
              <div className="text-2xl text-white mb-1">{totalVolume.toLocaleString()}</div>
              <div className="text-[#888888]">Total lbs</div>
            </div>

            <div className="text-center p-4 bg-[#0a0a0a] rounded-xl">
              <Hash className="w-6 h-6 text-[#888888] mx-auto mb-2" />
              <div className="text-2xl text-white mb-1">{totalSets}</div>
              <div className="text-[#888888]">Total Sets</div>
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-[#141414] border-[#262626]">
          <h4 className="text-white mb-3">Top Lift</h4>
          <div className="flex items-center justify-between">
            <span className="text-[#888888]">{topLift.exercise}</span>
            <span className="text-[#ff6b35] text-2xl">{topLift.weight} lbs</span>
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-[#ff6b35]/10 to-[#ff6b35]/5 border-[#ff6b35]/20">
          <p className="text-white text-center leading-relaxed">
            "Consistency beats perfection. Another rep toward your best self."
          </p>
        </Card>

        <div className="space-y-3 pt-4">
          <Button
            onClick={() => navigate("/share-card", { state: location.state })}
            className="w-full h-14 bg-[#ff6b35] hover:bg-[#ff6b35]/90 text-white shadow-lg shadow-[#ff6b35]/20"
            size="lg"
          >
            <Sparkles className="w-5 h-5" />
            Create Share Card
          </Button>
          <Button
            onClick={() => navigate("/dashboard")}
            variant="outline"
            className="w-full h-14 border-[#262626] bg-[#141414] hover:bg-[#1a1a1a] text-white"
          >
            Back to Home
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
