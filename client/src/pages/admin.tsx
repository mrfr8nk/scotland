import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import TopHeader from "@/components/TopHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  Settings, 
  Plus, 
  Edit, 
  Trash2, 
  Save,
  Users,
  Calendar,
  Newspaper,
  Video,
  FileText,
  Shield
} from "lucide-react";

export default function Admin() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!isLoading && (!isAuthenticated || !user?.isAdmin)) {
      toast({
        title: "Access Denied",
        description: "Admin access required",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/";
      }, 2000);
    }
  }, [isAuthenticated, isLoading, user, toast]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-scotland-light flex items-center justify-center">
        <div className="text-center">
          <Shield className="w-16 h-16 text-scotland-blue mx-auto mb-4 animate-pulse" />
          <p className="text-scotland-dark font-medium">Loading admin panel...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user?.isAdmin) {
    return (
      <div className="min-h-screen bg-scotland-light flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-6 text-center">
            <Shield className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-scotland-dark mb-2">Access Denied</h2>
            <p className="text-gray-600">You need admin privileges to access this page.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-scotland-light">
      <TopHeader />
      
      <main className="p-6 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-scotland-dark mb-2">Admin Panel</h1>
          <p className="text-gray-600">Manage Scotland FC website content and settings</p>
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="news">News</TabsTrigger>
            <TabsTrigger value="matches">Matches</TabsTrigger>
            <TabsTrigger value="videos">Videos</TabsTrigger>
            <TabsTrigger value="teams">Teams</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview">
            <AdminOverview />
          </TabsContent>
          
          <TabsContent value="news">
            <NewsManagement />
          </TabsContent>
          
          <TabsContent value="matches">
            <MatchManagement />
          </TabsContent>
          
          <TabsContent value="videos">
            <VideoManagement />
          </TabsContent>
          
          <TabsContent value="teams">
            <TeamManagement />
          </TabsContent>
          
          <TabsContent value="settings">
            <SiteSettings />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

function AdminOverview() {
  const { data: stats } = useQuery({
    queryKey: ["/api/admin/stats"],
    enabled: false, // We'll mock this for now
  });

  const mockStats = {
    totalUsers: 1247,
    totalMatches: 156,
    totalNews: 89,
    totalVideos: 234,
    liveMatches: 1,
    recentNews: 5
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <Users className="w-12 h-12 text-scotland-blue" />
              <div>
                <p className="text-sm text-gray-600">Total Users</p>
                <p className="text-2xl font-bold text-scotland-dark">{mockStats.totalUsers}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <Calendar className="w-12 h-12 text-scotland-orange" />
              <div>
                <p className="text-sm text-gray-600">Total Matches</p>
                <p className="text-2xl font-bold text-scotland-dark">{mockStats.totalMatches}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <Newspaper className="w-12 h-12 text-green-600" />
              <div>
                <p className="text-sm text-gray-600">News Articles</p>
                <p className="text-2xl font-bold text-scotland-dark">{mockStats.totalNews}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <Video className="w-12 h-12 text-purple-600" />
              <div>
                <p className="text-sm text-gray-600">Videos</p>
                <p className="text-2xl font-bold text-scotland-dark">{mockStats.totalVideos}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <div>
                <p className="text-sm text-gray-600">Live Matches</p>
                <p className="text-2xl font-bold text-scotland-dark">{mockStats.liveMatches}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <FileText className="w-12 h-12 text-blue-600" />
              <div>
                <p className="text-sm text-gray-600">Recent News</p>
                <p className="text-2xl font-bold text-scotland-dark">{mockStats.recentNews}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button className="bg-scotland-blue hover:bg-blue-800 h-20 flex-col space-y-2">
              <Plus className="w-6 h-6" />
              <span>Add Match</span>
            </Button>
            <Button className="bg-scotland-orange hover:bg-orange-600 h-20 flex-col space-y-2">
              <Plus className="w-6 h-6" />
              <span>Add News</span>
            </Button>
            <Button className="bg-green-600 hover:bg-green-700 h-20 flex-col space-y-2">
              <Plus className="w-6 h-6" />
              <span>Add Video</span>
            </Button>
            <Button className="bg-purple-600 hover:bg-purple-700 h-20 flex-col space-y-2">
              <Settings className="w-6 h-6" />
              <span>Settings</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function NewsManagement() {
  const [showAddForm, setShowAddForm] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: news = [] } = useQuery({
    queryKey: ["/api/news"],
  });

  const createNewsMutation = useMutation({
    mutationFn: async (newsData: any) => {
      return await apiRequest("/api/admin/news", {
        method: "POST",
        body: JSON.stringify(newsData),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/news"] });
      setShowAddForm(false);
      toast({
        title: "Success",
        description: "News article created successfully",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to create news article",
        variant: "destructive",
      });
    },
  });

  const handleCreateNews = (formData: FormData) => {
    const newsData = {
      title: formData.get("title"),
      summary: formData.get("summary"),
      content: formData.get("content"),
      category: formData.get("category"),
      imageUrl: formData.get("imageUrl"),
      author: formData.get("author"),
    };
    createNewsMutation.mutate(newsData);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-scotland-dark">News Management</h2>
        <Button 
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-scotland-orange hover:bg-orange-600"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add News Article
        </Button>
      </div>

      {showAddForm && (
        <Card>
          <CardHeader>
            <CardTitle>Create News Article</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={(e) => {
              e.preventDefault();
              handleCreateNews(new FormData(e.currentTarget));
            }} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Title</label>
                  <Input name="title" required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Category</label>
                  <Select name="category" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="breaking">Breaking</SelectItem>
                      <SelectItem value="preview">Match Preview</SelectItem>
                      <SelectItem value="club">Club News</SelectItem>
                      <SelectItem value="transfer">Transfer</SelectItem>
                      <SelectItem value="community">Community</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Summary</label>
                <Textarea name="summary" rows={3} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Content</label>
                <Textarea name="content" rows={6} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Image URL</label>
                  <Input name="imageUrl" type="url" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Author</label>
                  <Input name="author" />
                </div>
              </div>
              <div className="flex space-x-2">
                <Button type="submit" disabled={createNewsMutation.isPending}>
                  {createNewsMutation.isPending ? "Creating..." : "Create Article"}
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4">
        {news.map((article: any) => (
          <Card key={article._id}>
            <CardContent className="p-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <Badge variant="secondary">{article.category}</Badge>
                    <span className="text-sm text-gray-500">
                      {new Date(article.publishedAt).toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-scotland-dark mb-2">{article.title}</h3>
                  <p className="text-gray-600 text-sm mb-2">{article.summary}</p>
                  {article.author && (
                    <p className="text-xs text-gray-500">By: {article.author}</p>
                  )}
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function MatchManagement() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-scotland-dark">Match Management</h2>
        <Button className="bg-scotland-blue hover:bg-blue-800">
          <Plus className="w-4 h-4 mr-2" />
          Add Match
        </Button>
      </div>
      <Card>
        <CardContent className="p-6 text-center">
          <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600 mb-2">Match Management</h3>
          <p className="text-gray-500">Create and manage match fixtures, scores, and live updates.</p>
        </CardContent>
      </Card>
    </div>
  );
}

function VideoManagement() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-scotland-dark">Video Management</h2>
        <Button className="bg-green-600 hover:bg-green-700">
          <Plus className="w-4 h-4 mr-2" />
          Add Video
        </Button>
      </div>
      <Card>
        <CardContent className="p-6 text-center">
          <Video className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600 mb-2">Video Management</h3>
          <p className="text-gray-500">Upload and manage match highlights, interviews, and exclusive content.</p>
        </CardContent>
      </Card>
    </div>
  );
}

function TeamManagement() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-scotland-dark">Team Management</h2>
        <Button className="bg-purple-600 hover:bg-purple-700">
          <Plus className="w-4 h-4 mr-2" />
          Add Team
        </Button>
      </div>
      <Card>
        <CardContent className="p-6 text-center">
          <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600 mb-2">Team Management</h3>
          <p className="text-gray-500">Manage team information, logos, and player details.</p>
        </CardContent>
      </Card>
    </div>
  );
}

function SiteSettings() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: settings } = useQuery({
    queryKey: ["/api/admin/settings"],
  });

  const updateSettingsMutation = useMutation({
    mutationFn: async (settingsData: any) => {
      return await apiRequest("/api/admin/settings", {
        method: "PUT",
        body: JSON.stringify(settingsData),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/settings"] });
      toast({
        title: "Success",
        description: "Settings updated successfully",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update settings",
        variant: "destructive",
      });
    },
  });

  const handleUpdateSettings = (formData: FormData) => {
    const settingsData = {
      siteName: formData.get("siteName"),
      siteDescription: formData.get("siteDescription"),
      heroTitle: formData.get("heroTitle"),
      heroSubtitle: formData.get("heroSubtitle"),
      socialLinks: {
        facebook: formData.get("facebook"),
        twitter: formData.get("twitter"),
        instagram: formData.get("instagram"),
        youtube: formData.get("youtube"),
      },
    };
    updateSettingsMutation.mutate(settingsData);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-scotland-dark">Site Settings</h2>
      
      <Card>
        <CardHeader>
          <CardTitle>General Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={(e) => {
            e.preventDefault();
            handleUpdateSettings(new FormData(e.currentTarget));
          }} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Site Name</label>
                <Input 
                  name="siteName" 
                  defaultValue={settings?.siteName || "Scotland FC"}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Site Description</label>
                <Input 
                  name="siteDescription" 
                  defaultValue={settings?.siteDescription || "Your All-Access Pass to SCOTLAND FC"}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Hero Title</label>
                <Input 
                  name="heroTitle" 
                  defaultValue={settings?.heroTitle || "Welcome to Scotland FC"}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Hero Subtitle</label>
                <Input 
                  name="heroSubtitle" 
                  defaultValue={settings?.heroSubtitle || "Experience the passion, follow the journey"}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Facebook</label>
                <Input 
                  name="facebook" 
                  placeholder="https://facebook.com/..." 
                  defaultValue={settings?.socialLinks?.facebook || ""}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Twitter</label>
                <Input 
                  name="twitter" 
                  placeholder="https://twitter.com/..." 
                  defaultValue={settings?.socialLinks?.twitter || ""}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Instagram</label>
                <Input 
                  name="instagram" 
                  placeholder="https://instagram.com/..." 
                  defaultValue={settings?.socialLinks?.instagram || ""}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">YouTube</label>
                <Input 
                  name="youtube" 
                  placeholder="https://youtube.com/..." 
                  defaultValue={settings?.socialLinks?.youtube || ""}
                />
              </div>
            </div>
            
            <Button type="submit" disabled={updateSettingsMutation.isPending}>
              <Save className="w-4 h-4 mr-2" />
              {updateSettingsMutation.isPending ? "Saving..." : "Save Settings"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}