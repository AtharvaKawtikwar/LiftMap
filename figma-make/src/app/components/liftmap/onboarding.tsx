import { useState } from "react";
import { useNavigate } from "react-router";
import { ChevronLeft } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Card } from "../ui/card";
import { Progress } from "../ui/progress";

export function OnboardingScreen() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [gymName, setGymName] = useState("");
  const [monthlyFee, setMonthlyFee] = useState("");
  const [weeklyGoal, setWeeklyGoal] = useState(3);
  const [fitnessGoal, setFitnessGoal] = useState("");

  const totalSteps = 4;

  const goals = [
    { id: "strength", label: "Build Strength", emoji: "💪" },
    { id: "muscle", label: "Gain Muscle", emoji: "🔥" },
    { id: "lose", label: "Lose Weight", emoji: "⚡" },
    { id: "maintain", label: "Stay Active", emoji: "✨" },
  ];

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      navigate("/dashboard");
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const percentage = (step / totalSteps) * 100;

  return (
    <div className="min-h-screen bg-[#0a0a0a] pb-8">
      <div className="max-w-md mx-auto px-6 pt-12">
        <div className="mb-8">
          {step > 1 && (
            <button onClick={handleBack} className="mb-4 text-[#888888] hover:text-white transition-colors">
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}
          <Progress value={percentage} className="mb-2" />
          <p className="text-[#888888]">
            Step {step} of {totalSteps}
          </p>
        </div>

        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-white text-2xl mb-2">Where do you train?</h2>
              <p className="text-[#888888]">We'll help you track your gym membership value</p>
            </div>
            <div>
              <label className="block text-white mb-2 px-1">Gym Name</label>
              <Input
                placeholder="e.g., Equinox, Planet Fitness"
                value={gymName}
                onChange={(e) => setGymName(e.target.value)}
                className="h-12 bg-[#1a1a1a] border-[#262626] text-white"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-white text-2xl mb-2">How much do you pay?</h2>
              <p className="text-[#888888]">We'll calculate cost per workout</p>
            </div>
            <div>
              <label className="block text-white mb-2 px-1">Monthly Membership Fee</label>
              <Input
                type="number"
                placeholder="50"
                value={monthlyFee}
                onChange={(e) => setMonthlyFee(e.target.value)}
                className="h-12 bg-[#1a1a1a] border-[#262626] text-white"
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-white text-2xl mb-2">Weekly workout goal</h2>
              <p className="text-[#888888]">How many times per week do you want to train?</p>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {[2, 3, 4, 5].map((num) => (
                <Card
                  key={num}
                  onClick={() => setWeeklyGoal(num)}
                  className={`aspect-square flex items-center justify-center cursor-pointer transition-all ${
                    weeklyGoal === num
                      ? "border-[#ff6b35] bg-[#ff6b35]/5"
                      : "border-[#262626] bg-[#141414] hover:border-[#ff6b35]/50"
                  }`}
                >
                  <span className="text-3xl text-white">{num}x</span>
                </Card>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-white text-2xl mb-2">What's your goal?</h2>
              <p className="text-[#888888]">This helps us personalize your experience</p>
            </div>
            <div className="space-y-3">
              {goals.map((goal) => (
                <Card
                  key={goal.id}
                  onClick={() => setFitnessGoal(goal.id)}
                  className={`flex items-center gap-4 p-5 cursor-pointer transition-all ${
                    fitnessGoal === goal.id
                      ? "border-[#ff6b35] bg-[#ff6b35]/5"
                      : "border-[#262626] bg-[#141414] hover:border-[#ff6b35]/50"
                  }`}
                >
                  <span className="text-3xl">{goal.emoji}</span>
                  <span className="text-white text-lg">{goal.label}</span>
                </Card>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8">
          <Button
            onClick={handleNext}
            className="w-full h-14 bg-[#ff6b35] hover:bg-[#ff6b35]/90 text-white"
            size="lg"
          >
            {step === totalSteps ? "Get Started" : "Continue"}
          </Button>
        </div>
      </div>
    </div>
  );
}
