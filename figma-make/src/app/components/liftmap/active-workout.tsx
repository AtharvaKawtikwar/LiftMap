import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import { ChevronLeft, Plus, Timer, TrendingUp, Hash, X } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";

interface Exercise {
  id: string;
  name: string;
  muscle: string;
  sets: { reps: number; weight: number }[];
}

export function ActiveWorkoutScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { workoutType } = location.state || { workoutType: "push" };

  const [duration, setDuration] = useState(0);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [showAddExercise, setShowAddExercise] = useState(false);
  const [newExerciseName, setNewExerciseName] = useState("");
  const [newExerciseMuscle, setNewExerciseMuscle] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setDuration((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const totalVolume = exercises.reduce(
    (acc, ex) => acc + ex.sets.reduce((sum, set) => sum + set.reps * set.weight, 0),
    0
  );

  const totalSets = exercises.reduce((acc, ex) => acc + ex.sets.length, 0);

  const topLift = exercises.reduce(
    (max, ex) => {
      const heaviest = Math.max(...ex.sets.map((s) => s.weight), 0);
      return heaviest > max.weight ? { weight: heaviest, exercise: ex.name } : max;
    },
    { weight: 0, exercise: "" }
  );

  const quickExercises = [
    "Bench Press",
    "Squats",
    "Deadlift",
    "Pull-ups",
    "Shoulder Press",
    "Rows",
  ];

  const addExercise = (name: string, muscle: string = "Mixed") => {
    const newExercise: Exercise = {
      id: Date.now().toString(),
      name,
      muscle,
      sets: [],
    };
    setExercises([...exercises, newExercise]);
    setShowAddExercise(false);
    setNewExerciseName("");
    setNewExerciseMuscle("");
  };

  const addSet = (exerciseId: string) => {
    setExercises(
      exercises.map((ex) =>
        ex.id === exerciseId
          ? { ...ex, sets: [...ex.sets, { reps: 10, weight: 135 }] }
          : ex
      )
    );
  };

  const updateSet = (exerciseId: string, setIndex: number, field: "reps" | "weight", value: number) => {
    setExercises(
      exercises.map((ex) =>
        ex.id === exerciseId
          ? {
              ...ex,
              sets: ex.sets.map((set, i) =>
                i === setIndex ? { ...set, [field]: value } : set
              ),
            }
          : ex
      )
    );
  };

  const deleteExercise = (exerciseId: string) => {
    setExercises(exercises.filter((ex) => ex.id !== exerciseId));
  };

  const handleFinish = () => {
    navigate("/workout-complete", {
      state: {
        workoutType,
        duration,
        totalVolume,
        totalSets,
        topLift,
        exercises,
      },
    });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-8">
      <div className="max-w-md mx-auto">
        <div className="sticky top-0 bg-[#0a0a0a] border-b-2 border-[#262626] px-6 py-4 z-10">
          <div className="flex items-center justify-between mb-3">
            <button
              onClick={() => navigate("/start-workout")}
              className="text-[#888888] hover:text-white transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <h2 className="text-white text-xl capitalize">{workoutType} Day</h2>
            <div className="w-6" />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-[#888888]">
              <Timer className="w-4 h-4" />
              <span>{formatTime(duration)}</span>
            </div>
            <div className="flex items-center gap-4 text-[#888888]">
              <div className="flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                <span>{totalVolume.toLocaleString()} lbs</span>
              </div>
              <div className="flex items-center gap-1">
                <Hash className="w-4 h-4" />
                <span>{totalSets} sets</span>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 pt-6 space-y-6">
          {totalSets > 0 && (
            <Card className="p-4 bg-gradient-to-br from-[#ff6b35]/10 to-[#ff6b35]/5 border-[#ff6b35]/20">
              <p className="text-[#888888] mb-2">Your LiftMap is building...</p>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-white">Top Lift</span>
                  <span className="text-[#ff6b35]">
                    {topLift.exercise} • {topLift.weight} lbs
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white">Volume</span>
                  <span className="text-[#ff6b35]">{totalVolume.toLocaleString()} lbs</span>
                </div>
              </div>
            </Card>
          )}

          {!showAddExercise && exercises.length === 0 && (
            <div className="py-8 text-center space-y-4">
              <p className="text-[#888888]">Quick add exercises</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {quickExercises.map((name) => (
                  <button
                    key={name}
                    onClick={() => addExercise(name)}
                    className="px-4 py-2 bg-[#1a1a1a] border border-[#262626] rounded-full text-white hover:border-[#ff6b35]/50 active:scale-95 transition-all"
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {showAddExercise && (
            <Card className="p-5 space-y-4 bg-[#141414] border-[#262626]">
              <div className="flex items-center justify-between">
                <h3 className="text-white">Add Exercise</h3>
                <button
                  onClick={() => setShowAddExercise(false)}
                  className="text-[#888888] hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <Input
                placeholder="Exercise name"
                value={newExerciseName}
                onChange={(e) => setNewExerciseName(e.target.value)}
                className="h-12 bg-[#1a1a1a] border-[#262626] text-white"
              />
              <Input
                placeholder="Muscle group (optional)"
                value={newExerciseMuscle}
                onChange={(e) => setNewExerciseMuscle(e.target.value)}
                className="h-12 bg-[#1a1a1a] border-[#262626] text-white"
              />
              <Button
                onClick={() => addExercise(newExerciseName, newExerciseMuscle || "Mixed")}
                disabled={!newExerciseName}
                className="w-full h-12 bg-[#ff6b35] hover:bg-[#ff6b35]/90 text-white"
              >
                Add Exercise
              </Button>
            </Card>
          )}

          <div className="space-y-4">
            {exercises.map((exercise) => (
              <Card key={exercise.id} className="p-5 space-y-3 bg-[#141414] border-[#262626]">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-white text-lg">{exercise.name}</h3>
                    <p className="text-[#888888]">{exercise.muscle}</p>
                  </div>
                  <button
                    onClick={() => deleteExercise(exercise.id)}
                    className="text-[#ef4444] p-1 hover:text-[#ef4444]/80 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {exercise.sets.map((set, i) => (
                  <div key={i} className="grid grid-cols-3 gap-3 items-center">
                    <div className="text-[#888888]">Set {i + 1}</div>
                    <Input
                      type="number"
                      value={set.reps}
                      onChange={(e) =>
                        updateSet(exercise.id, i, "reps", parseInt(e.target.value) || 0)
                      }
                      placeholder="Reps"
                      className="text-center h-10 bg-[#1a1a1a] border-[#262626] text-white"
                    />
                    <Input
                      type="number"
                      value={set.weight}
                      onChange={(e) =>
                        updateSet(exercise.id, i, "weight", parseInt(e.target.value) || 0)
                      }
                      placeholder="Lbs"
                      className="text-center h-10 bg-[#1a1a1a] border-[#262626] text-white"
                    />
                  </div>
                ))}

                <Button
                  onClick={() => addSet(exercise.id)}
                  variant="outline"
                  className="w-full border-[#262626] bg-transparent hover:bg-[#1a1a1a] text-white"
                >
                  <Plus className="w-4 h-4" />
                  Add Set
                </Button>
              </Card>
            ))}
          </div>

          {!showAddExercise && (
            <Button
              onClick={() => setShowAddExercise(true)}
              variant="outline"
              size="lg"
              className="w-full h-14 border-[#262626] bg-[#141414] hover:bg-[#1a1a1a] text-white"
            >
              <Plus className="w-5 h-5" />
              Add Exercise
            </Button>
          )}

          {exercises.length > 0 && (
            <Button
              onClick={handleFinish}
              size="lg"
              className="w-full h-14 bg-[#ff6b35] hover:bg-[#ff6b35]/90 text-white mb-8"
            >
              Finish Workout
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
