import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import TopHeader from "@/components/TopHeader";
import BottomNavigation from "@/components/BottomNavigation";
import HeroCarousel from "@/components/HeroCarousel";
import LiveMatches from "@/components/LiveMatches";
import LatestReplays from "@/components/LatestReplays";
import FeaturedShows from "@/components/FeaturedShows";
import LatestNews from "@/components/LatestNews";

export default function Home() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-scotland-light flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-scotland-blue rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <div className="w-8 h-8 bg-white rounded-full"></div>
          </div>
          <p className="text-scotland-dark font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-scotland-light">
      <TopHeader />
      
      <main className="pb-20">
        <HeroCarousel />
        <LiveMatches />
        <LatestReplays />
        <FeaturedShows />
        <LatestNews />
      </main>

      <BottomNavigation activeTab="home" />
    </div>
  );
}
