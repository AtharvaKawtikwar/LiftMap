import { useState } from "react";
import { Calendar, TrendingUp, Hash, Timer, Image as ImageIcon } from "lucide-react";
import { Card } from "../ui/card";
import { BottomNav } from "./bottom-nav";

export function HistoryScreen() {
  const [filter, setFilter] = useState("all");

  const workouts = [
    {
      id: "1",
      type: "Push",
      date: "May 5, 2026",
      duration: 45,
      volume: 12450,
      sets: 12,
      topLift: { exercise: "Bench Press", weight: 225 },
      hasCard: true,
    },
    {
      id: "2",
      type: "Pull",
      date: "May 3, 2026",
      duration: 50,
      volume: 14200,
      sets: 14,
      topLift: { exercise: "Deadlift", weight: 315 },
      hasCard: true,
    },
    {
      id: "3",
      type: "Legs",
      date: "May 1, 2026",
      duration: 55,
      volume: 18500,
      sets: 16,
      topLift: { exercise: "Squats", weight: 275 },
      hasCard: false,
    },
    {
      id: "4",
      type: "Push",
      date: "Apr 29, 2026",
      duration: 42,
      volume: 11800,
      sets: 11,
      topLift: { exercise: "Shoulder Press", weight: 135 },
      hasCard: true,
    },
  ];

  const filters = ["All", "Push", "Pull", "Legs"];

  const filteredWorkouts =
    filter === "all"
      ? workouts
      : workouts.filter((w) => w.type.toLowerCase() === filter.toLowerCase());

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-24">
      <div className="max-w-md mx-auto px-6 pt-12 space-y-6">
        <h1 className="text-white text-3xl">History</h1>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f.toLowerCase())}
              className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                filter === f.toLowerCase()
                  ? "bg-[#ff6b35] text-white"
                  : "bg-[#1a1a1a] text-[#888888] hover:bg-[#262626]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filteredWorkouts.map((workout) => (
            <Card key={workout.id} className="p-5 space-y-4 bg-[#141414] border-[#262626]">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-white text-lg mb-1">{workout.type} Day</h3>
                  <div className="flex items-center gap-2 text-[#888888]">
                    <Calendar className="w-4 h-4" />
                    <span>{workout.date}</span>
                  </div>
                </div>
                {workout.hasCard && (
                  <div className="w-10 h-10 bg-[#262626] rounded-lg flex items-center justify-center">
                    <ImageIcon className="w-5 h-5 text-[#888888]" />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-[#0a0a0a] rounded-lg p-3">
                  <Timer className="w-4 h-4 text-[#888888] mx-auto mb-1" />
                  <div className="text-white">{workout.duration} min</div>
                </div>
                <div className="bg-[#0a0a0a] rounded-lg p-3">
                  <TrendingUp className="w-4 h-4 text-[#10b981] mx-auto mb-1" />
                  <div className="text-white">{workout.volume.toLocaleString()}</div>
                </div>
                <div className="bg-[#0a0a0a] rounded-lg p-3">
                  <Hash className="w-4 h-4 text-[#888888] mx-auto mb-1" />
                  <div className="text-white">{workout.sets}</div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#262626]">
                <span className="text-[#888888]">Top: {workout.topLift.exercise}</span>
                <span className="text-[#ff6b35]">{workout.topLift.weight} lbs</span>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
