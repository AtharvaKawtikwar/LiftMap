import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { ChevronLeft, Download, Share2, Flame, TrendingUp, Hash, Timer } from "lucide-react";
import { Button } from "../ui/button";
import { motion } from "motion/react";

export function ShareCardScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { workoutType, duration, totalVolume, totalSets, topLift } = location.state || {};

  const [cardStyle, setCardStyle] = useState<"photo" | "muscle" | "minimal">("minimal");

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    return `${mins} min`;
  };

  const currentStreak = 6;
  const userName = "Alex";
  const muscles = workoutType === "push" ? "Chest, Shoulders, Triceps" : "Back, Biceps";

  const cardStyles = [
    { id: "minimal", label: "Minimal Stats" },
    { id: "photo", label: "Photo Card" },
    { id: "muscle", label: "Muscle Map" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-8">
      <div className="max-w-md mx-auto px-6 pt-12 space-y-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="text-[#888888] hover:text-white transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-white text-2xl">Share Card</h1>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {cardStyles.map((style) => (
            <button
              key={style.id}
              onClick={() => setCardStyle(style.id as any)}
              className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                cardStyle === style.id
                  ? "bg-[#ff6b35] text-white"
                  : "bg-[#1a1a1a] text-[#888888] hover:bg-[#262626]"
              }`}
            >
              {style.label}
            </button>
          ))}
        </div>

        <motion.div
          key={cardStyle}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="aspect-[9/16] bg-gradient-to-br from-[#1a1a1a] via-[#141414] to-[#0a0a0a] rounded-3xl p-8 border-2 border-[#262626] flex flex-col justify-between relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#ff6b35]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#10b981]/5 rounded-full blur-3xl" />

          <div className="relative z-10">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-white text-3xl mb-1">{userName}</h2>
                <p className="text-[#888888]">@{userName.toLowerCase()}</p>
              </div>
              <div className="w-12 h-12 bg-[#ff6b35] rounded-2xl flex items-center justify-center">
                <span className="text-white text-xl">L</span>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-white text-2xl capitalize">{workoutType} Day</h3>
              <p className="text-[#888888]">{muscles}</p>
            </div>
          </div>

          <div className="relative z-10 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#0a0a0a]/50 backdrop-blur-xl rounded-2xl p-4 border border-[#262626]">
                <Timer className="w-5 h-5 text-[#888888] mb-2" />
                <div className="text-2xl text-white mb-1">{formatTime(duration)}</div>
                <div className="text-[#888888]">Duration</div>
              </div>

              <div className="bg-[#0a0a0a]/50 backdrop-blur-xl rounded-2xl p-4 border border-[#262626]">
                <Flame className="w-5 h-5 text-[#ff6b35] mb-2" />
                <div className="text-2xl text-white mb-1">{currentStreak}</div>
                <div className="text-[#888888]">Streak</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#ff6b35] to-[#ff8c61] rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-white/80">Top Lift</span>
                <Hash className="w-5 h-5 text-white/80" />
              </div>
              <div className="text-white text-xl mb-1">{topLift.exercise}</div>
              <div className="text-white text-4xl">{topLift.weight} lbs</div>
            </div>

            <div className="flex items-center justify-between bg-[#0a0a0a]/50 backdrop-blur-xl rounded-2xl p-4 border border-[#262626]">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#10b981]" />
                <span className="text-white">Total Volume</span>
              </div>
              <span className="text-[#10b981] text-xl">{totalVolume.toLocaleString()} lbs</span>
            </div>

            <div className="text-center pt-4">
              <p className="text-white/60">Created with LiftMap</p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            size="lg"
            className="w-full h-14 border-[#262626] bg-[#141414] hover:bg-[#1a1a1a] text-white"
          >
            <Download className="w-5 h-5" />
            Save
          </Button>
          <Button
            size="lg"
            className="w-full h-14 bg-[#ff6b35] hover:bg-[#ff6b35]/90 text-white"
          >
            <Share2 className="w-5 h-5" />
            Share
          </Button>
        </div>

        <Button
          onClick={() => navigate("/dashboard")}
          variant="ghost"
          className="w-full text-[#888888] hover:text-white hover:bg-transparent"
        >
          Done
        </Button>
      </div>
    </div>
  );
}
