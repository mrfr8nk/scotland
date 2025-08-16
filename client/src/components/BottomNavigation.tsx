import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Home, Tv, RotateCcw, Newspaper, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface BottomNavigationProps {
  activeTab: string;
}

export default function BottomNavigation({ activeTab }: BottomNavigationProps) {
  const [, setLocation] = useLocation();

  const navItems = [
    { id: "home", icon: Home, label: "Home", path: "/" },
    { id: "live", icon: Tv, label: "Live", path: "/live" },
    { id: "replays", icon: RotateCcw, label: "Replays", path: "/replays" },
    { id: "news", icon: Newspaper, label: "News", path: "/news" },
    { id: "profile", icon: User, label: "Profile", path: "/profile" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-scotland-dark text-white border-t border-gray-800 z-50">
      <div className="flex justify-around items-center py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <Button
              key={item.id}
              variant="ghost"
              onClick={() => setLocation(item.path)}
              className={cn(
                "flex flex-col items-center py-2 px-3 rounded-lg transition-all text-gray-400 hover:text-white",
                isActive && "text-scotland-orange bg-scotland-blue bg-opacity-10"
              )}
            >
              <Icon className="w-5 h-5 mb-1" />
              <span className="text-xs font-medium">{item.label}</span>
            </Button>
          );
        })}
      </div>
    </nav>
  );
}
