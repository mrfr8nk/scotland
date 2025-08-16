import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import TopHeader from "@/components/TopHeader";
import BottomNavigation from "@/components/BottomNavigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { 
  User, 
  History, 
  Bookmark, 
  Bell, 
  Globe, 
  Palette, 
  HelpCircle, 
  Settings, 
  LogOut,
  Play,
  Star,
  ChevronRight
} from "lucide-react";

export default function Profile() {
  const { toast } = useToast();
  const { user, isAuthenticated, isLoading } = useAuth();

  const { data: watchHistory = [] } = useQuery({
    queryKey: ["/api/user/watch-history"],
    enabled: isAuthenticated,
  });

  const { data: bookmarks = [] } = useQuery({
    queryKey: ["/api/user/bookmarks"],
    enabled: isAuthenticated,
  });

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

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      window.location.href = '/';
    } catch (error) {
      console.error('Logout error:', error);
      window.location.href = '/';
    }
  };

  const recentActivity = [
    {
      id: 1,
      type: "watch",
      title: "Watched: Scotland FC vs Hearts",
      subtitle: "Full Match • 2 days ago",
      icon: Play,
      iconColor: "text-scotland-blue"
    },
    {
      id: 2,
      type: "bookmark",
      title: "Saved: Transfer News Article",
      subtitle: "3 days ago",
      icon: Bookmark,
      iconColor: "text-scotland-orange"
    },
    {
      id: 3,
      type: "watch",
      title: "Watched: Match Highlights",
      subtitle: "1 week ago",
      icon: Star,
      iconColor: "text-yellow-500"
    }
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-scotland-light flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-scotland-blue rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <User className="w-8 h-8 text-white" />
          </div>
          <p className="text-scotland-dark font-medium">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-scotland-light">
      <TopHeader />
      
      <main className="pb-20 p-4">
        {/* User Profile Header */}
        <Card className="bg-gradient-to-r from-scotland-blue to-scotland-dark text-white mb-6">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                {user?.profileImageUrl ? (
                  <img
                    src={user.profileImageUrl}
                    alt="Profile"
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <User className="w-8 h-8" />
                )}
              </div>
              <div>
                <h2 className="text-xl font-bold">
                  {user?.firstName && user?.lastName 
                    ? `${user.firstName} ${user.lastName}`
                    : user?.email?.split('@')[0] || 'Scotland FC Fan'
                  }
                </h2>
                <p className="text-scotland-orange">
                  {user?.subscriptionStatus === 'premium' ? 'Premium Member' : 'Free Member'}
                </p>
              </div>
            </div>
            
            <div className="bg-white bg-opacity-10 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold">Subscription Status</span>
                <span className={`px-2 py-1 rounded text-sm ${
                  user?.subscriptionStatus === 'premium' 
                    ? 'bg-green-500 text-white' 
                    : 'bg-gray-500 text-white'
                }`}>
                  {user?.subscriptionStatus === 'premium' ? 'Active' : 'Free'}
                </span>
              </div>
              <p className="text-sm opacity-75 mb-3">
                {user?.subscriptionStatus === 'premium' 
                  ? 'Premium Plan - Renews March 15, 2025'
                  : 'Upgrade to Premium for exclusive content'
                }
              </p>
              <Button className="bg-scotland-orange hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg transition-all">
                {user?.subscriptionStatus === 'premium' ? 'Manage Subscription' : 'Upgrade to Premium'}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Button 
            variant="outline"
            className="bg-white rounded-xl p-4 shadow-lg text-center hover:shadow-xl transition-all h-auto flex-col space-y-2"
          >
            <History className="w-8 h-8 text-scotland-blue" />
            <span className="font-semibold text-scotland-dark">Watch History</span>
          </Button>
          
          <Button 
            variant="outline"
            className="bg-white rounded-xl p-4 shadow-lg text-center hover:shadow-xl transition-all h-auto flex-col space-y-2"
          >
            <Bookmark className="w-8 h-8 text-scotland-orange" />
            <span className="font-semibold text-scotland-dark">Saved Content</span>
          </Button>
        </div>

        {/* Recent Activity */}
        <Card className="shadow-lg mb-6">
          <CardContent className="p-6">
            <h3 className="text-lg font-bold text-scotland-dark mb-4">Recent Activity</h3>
            
            <div className="space-y-4">
              {recentActivity.map((activity) => {
                const Icon = activity.icon;
                return (
                  <div key={activity.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <Icon className={`w-5 h-5 ${activity.iconColor}`} />
                    <div className="flex-1">
                      <p className="font-medium text-scotland-dark">{activity.title}</p>
                      <p className="text-sm text-gray-500">{activity.subtitle}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Settings Menu */}
        <Card className="shadow-lg overflow-hidden">
          <CardContent className="p-0">
            <h3 className="text-lg font-bold text-scotland-dark p-4 border-b border-gray-200">Settings</h3>
            
            <div className="divide-y divide-gray-200">
              {/* Push Notifications */}
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Bell className="w-5 h-5 text-scotland-blue" />
                  <div>
                    <p className="font-medium text-scotland-dark">Push Notifications</p>
                    <p className="text-sm text-gray-500">Live matches and news</p>
                  </div>
                </div>
                <Switch defaultChecked />
              </div>

              {/* Language */}
              <Button 
                variant="ghost" 
                className="w-full p-4 flex items-center justify-between hover:bg-gray-50 rounded-none"
              >
                <div className="flex items-center space-x-3">
                  <Globe className="w-5 h-5 text-scotland-blue" />
                  <div className="text-left">
                    <p className="font-medium text-scotland-dark">Language</p>
                    <p className="text-sm text-gray-500">English (UK)</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </Button>

              {/* Theme */}
              <Button 
                variant="ghost" 
                className="w-full p-4 flex items-center justify-between hover:bg-gray-50 rounded-none"
              >
                <div className="flex items-center space-x-3">
                  <Palette className="w-5 h-5 text-scotland-blue" />
                  <div className="text-left">
                    <p className="font-medium text-scotland-dark">Theme</p>
                    <p className="text-sm text-gray-500">Light mode</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </Button>

              {/* Help & Contact */}
              <Button 
                variant="ghost" 
                className="w-full p-4 flex items-center justify-between hover:bg-gray-50 rounded-none"
              >
                <div className="flex items-center space-x-3">
                  <HelpCircle className="w-5 h-5 text-scotland-blue" />
                  <div className="text-left">
                    <p className="font-medium text-scotland-dark">Help & Contact</p>
                    <p className="text-sm text-gray-500">Support and FAQ</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </Button>

              {/* Account */}
              <Button 
                variant="ghost" 
                className="w-full p-4 flex items-center justify-between hover:bg-gray-50 rounded-none"
              >
                <div className="flex items-center space-x-3">
                  <Settings className="w-5 h-5 text-scotland-blue" />
                  <div className="text-left">
                    <p className="font-medium text-scotland-dark">Account Settings</p>
                    <p className="text-sm text-gray-500">Privacy and security</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </Button>

              {/* Logout */}
              <div className="p-4">
                <Button 
                  onClick={handleLogout}
                  className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-lg transition-all"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      <BottomNavigation activeTab="profile" />
    </div>
  );
}
