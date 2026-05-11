import { Home, Plus, History, User } from "lucide-react";
import { useLocation, useNavigate } from "react-router";

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const tabs = [
    { icon: Home, label: "Home", path: "/dashboard" },
    { icon: Plus, label: "Start", path: "/start-workout", highlight: true },
    { icon: History, label: "History", path: "/history" },
    { icon: User, label: "Profile", path: "/profile" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#0a0a0a] border-t-2 border-[#262626] pb-safe">
      <div className="max-w-md mx-auto flex items-center justify-around px-2 py-2">
        {tabs.map(({ icon: Icon, label, path, highlight }) => {
          const isActive = location.pathname === path;

          if (highlight) {
            return (
              <button
                key={path}
                onClick={() => navigate(path)}
                className="flex flex-col items-center justify-center relative"
              >
                <div className="w-14 h-14 bg-[#ff6b35] rounded-full flex items-center justify-center shadow-lg shadow-[#ff6b35]/30 active:scale-95 transition-transform">
                  <Icon className="w-7 h-7 text-white" strokeWidth={2.5} />
                </div>
              </button>
            );
          }

          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className="flex flex-col items-center justify-center gap-1 py-2 px-4 active:opacity-70 transition-opacity"
            >
              <Icon
                className={`w-6 h-6 ${isActive ? "text-[#ff6b35]" : "text-[#888888]"}`}
                strokeWidth={2}
              />
              <span className={`text-xs ${isActive ? "text-[#ff6b35]" : "text-[#888888]"}`}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
