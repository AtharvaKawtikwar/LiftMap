import { useState } from "react";
import { useNavigate } from "react-router";
import { Dumbbell } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

export function LoginScreen() {
  const navigate = useNavigate();
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = () => {
    if (isSignup) {
      navigate("/onboarding");
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-3">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-[#ff6b35] rounded-3xl flex items-center justify-center shadow-lg shadow-[#ff6b35]/30">
              <Dumbbell className="w-10 h-10 text-white" strokeWidth={2.5} />
            </div>
          </div>
          <h1 className="text-white text-4xl tracking-tight">
            LiftMap
          </h1>
          <p className="text-[#888888]">
            Track workouts. Build streaks. Share proof.
          </p>
        </div>

        <div className="space-y-4">
          {isSignup && (
            <div>
              <label className="block text-white mb-2 px-1">Name</label>
              <Input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-12 bg-[#1a1a1a] border-[#262626] text-white"
              />
            </div>
          )}
          <div>
            <label className="block text-white mb-2 px-1">Email</label>
            <Input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12 bg-[#1a1a1a] border-[#262626] text-white"
            />
          </div>
          <div>
            <label className="block text-white mb-2 px-1">Password</label>
            <Input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-12 bg-[#1a1a1a] border-[#262626] text-white"
            />
          </div>
        </div>

        <div className="space-y-3">
          <Button
            onClick={handleSubmit}
            className="w-full h-14 bg-[#ff6b35] hover:bg-[#ff6b35]/90 text-white shadow-lg shadow-[#ff6b35]/20"
            size="lg"
          >
            {isSignup ? "Create Account" : "Sign In"}
          </Button>

          <button
            onClick={() => setIsSignup(!isSignup)}
            className="w-full text-[#888888] py-3 hover:text-white transition-colors"
          >
            {isSignup ? "Already have an account? Sign in" : "New here? Create account"}
          </button>
        </div>
      </div>
    </div>
  );
}
