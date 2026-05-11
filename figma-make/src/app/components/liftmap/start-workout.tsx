import { useState } from "react";
import { useNavigate } from "react-router";
import { ChevronLeft, Dumbbell, ArrowRight } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { BottomNav } from "./bottom-nav";

export function StartWorkoutScreen() {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState("");

  const workoutTypes = [
    {
      id: "push",
      name: "Push",
      muscles: "Chest, Shoulders, Triceps",
      emoji: "💪",
      exercises: ["Bench Press", "Shoulder Press", "Tricep Dips"],
    },
    {
      id: "pull",
      name: "Pull",
      muscles: "Back, Biceps",
      emoji: "🔥",
      exercises: ["Pull-ups", "Barbell Rows", "Bicep Curls"],
    },
    {
      id: "legs",
      name: "Legs",
      muscles: "Quads, Hamstrings, Glutes",
      emoji: "⚡",
      exercises: ["Squats", "Deadlifts", "Leg Press"],
    },
    {
      id: "full",
      name: "Full Body",
      muscles: "Total Body",
      emoji: "✨",
      exercises: ["Squats", "Bench Press", "Rows"],
    },
    {
      id: "cardio",
      name: "Cardio",
      muscles: "Endurance",
      emoji: "🏃",
      exercises: ["Treadmill", "Bike", "Rowing"],
    },
    {
      id: "custom",
      name: "Custom",
      muscles: "Your Choice",
      emoji: "🎯",
      exercises: [],
    },
  ];

  const selectedWorkout = workoutTypes.find((w) => w.id === selectedType);

  const handleStart = (template: boolean) => {
    navigate("/active-workout", { state: { workoutType: selectedType, template } });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-24">
      <div className="max-w-md mx-auto px-6 pt-12 space-y-6">
        <div className="flex items-center gap-4 mb-2">
          <button
            onClick={() => navigate("/dashboard")}
            className="text-[#888888] hover:text-white transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-white text-2xl">Start Workout</h1>
        </div>

        <div className="space-y-3">
          {workoutTypes.map((type) => (
            <Card
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className={`p-5 cursor-pointer transition-all ${
                selectedType === type.id
                  ? "border-[#ff6b35] bg-[#ff6b35]/5"
                  : "border-[#262626] bg-[#141414] hover:border-[#ff6b35]/50"
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#262626] rounded-xl flex items-center justify-center text-2xl">
                  {type.emoji}
                </div>
                <div className="flex-1">
                  <h3 className="text-white text-lg mb-1">{type.name}</h3>
                  <p className="text-[#888888]">{type.muscles}</p>
                </div>
                {selectedType === type.id && (
                  <div className="w-6 h-6 bg-[#ff6b35] rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>

        {selectedWorkout && selectedWorkout.exercises.length > 0 && (
          <Card className="p-5 space-y-3 bg-[#141414] border-[#262626]">
            <h4 className="text-white">Template Preview</h4>
            <div className="space-y-2">
              {selectedWorkout.exercises.map((exercise, i) => (
                <div key={i} className="flex items-center gap-3 text-[#888888]">
                  <Dumbbell className="w-4 h-4" />
                  <span>{exercise}</span>
                </div>
              ))}
            </div>
          </Card>
        )}

        {selectedType && (
          <div className="space-y-3 pt-4">
            {selectedWorkout?.exercises.length ? (
              <>
                <Button
                  onClick={() => handleStart(true)}
                  className="w-full h-14 bg-[#ff6b35] hover:bg-[#ff6b35]/90 text-white"
                  size="lg"
                >
                  Start with Template
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button
                  onClick={() => handleStart(false)}
                  variant="outline"
                  className="w-full h-14 border-[#262626] bg-[#141414] hover:bg-[#1a1a1a] text-white"
                  size="lg"
                >
                  Start Empty Workout
                </Button>
              </>
            ) : (
              <Button
                onClick={() => handleStart(false)}
                className="w-full h-14 bg-[#ff6b35] hover:bg-[#ff6b35]/90 text-white"
                size="lg"
              >
                Start Workout
                <ArrowRight className="w-5 h-5" />
              </Button>
            )}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
