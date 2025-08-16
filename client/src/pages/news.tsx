import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import TopHeader from "@/components/TopHeader";
import BottomNavigation from "@/components/BottomNavigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Share, Bookmark, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function News() {
  const [activeFilter, setActiveFilter] = useState("all");

  const { data: news = [] } = useQuery({
    queryKey: ["/api/news"],
    select: (data: any[]) => {
      if (activeFilter === "all") return data;
      return data.filter(article => article.category === activeFilter);
    }
  });

  const filters = [
    { id: "all", label: "All News" },
    { id: "preview", label: "Match Previews" },
    { id: "club", label: "Club Updates" },
    { id: "transfer", label: "Transfers" }
  ];

  const defaultNews = [
    {
      id: 'default-1',
      title: "Scotland FC Announce Major Summer Signing",
      summary: "The club has confirmed the signing of highly-rated midfielder Jamie Morrison from Championship side Dundee United on a four-year deal. The 24-year-old Scotland international will join up with the squad immediately...",
      category: "transfer",
      imageUrl: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      author: "Transfer Team",
      publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      badge: "BREAKING"
    },
    {
      id: 'default-2',
      title: "Rangers Away: Everything You Need to Know",
      summary: "Team news, tactical analysis, and key battles to watch as Scotland FC travel to Ibrox for tomorrow's crucial Old Firm derby...",
      category: "preview",
      imageUrl: "https://images.unsplash.com/photo-1459865264687-595d652de67e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      author: "John MacDonald",
      publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      badge: "PREVIEW"
    },
    {
      id: 'default-3',
      title: "Captain Extends Contract Until 2027",
      summary: "Club captain Michael Stewart has signed a two-year contract extension, keeping him at Scotland FC until 2027. The defender expressed his delight at committing his future to the club...",
      category: "club",
      imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      author: "Sarah Wilson",
      publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      badge: "CLUB NEWS"
    },
    {
      id: 'default-4',
      title: "Stewart Returns to Full Training",
      summary: "Captain Michael Stewart has returned to full training after recovering from a hamstring injury and is available for selection for Saturday's match against Rangers...",
      category: "club",
      imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      author: "Medical Department",
      publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      badge: "MEDICAL"
    },
    {
      id: 'default-5',
      title: "Foundation Launches New Youth Program",
      summary: "The Scotland FC Foundation has announced the launch of a new youth development program aimed at providing football opportunities for underprivileged children...",
      category: "club",
      imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      author: "Foundation Team",
      publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      badge: "COMMUNITY"
    }
  ];

  const displayNews = news.length > 0 ? news : defaultNews.filter(article => 
    activeFilter === "all" || article.category === activeFilter
  );

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case "BREAKING": return "bg-red-500 animate-pulse";
      case "PREVIEW": return "bg-scotland-blue";
      case "CLUB NEWS": return "bg-scotland-orange";
      case "MEDICAL": return "bg-green-500";
      case "COMMUNITY": return "bg-purple-500";
      default: return "bg-gray-500";
    }
  };

  const getTimeAgo = (dateString: string) => {
    const now = new Date();
    const published = new Date(dateString);
    const diffInHours = Math.floor((now.getTime() - published.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    return `${Math.floor(diffInHours / 24)} day${Math.floor(diffInHours / 24) > 1 ? 's' : ''} ago`;
  };

  return (
    <div className="min-h-screen bg-scotland-light">
      <TopHeader />
      
      <main className="pb-20 p-4">
        <h2 className="text-2xl font-bold text-scotland-dark mb-6">Latest News</h2>
        
        {/* Filter Toggle */}
        <div className="flex space-x-2 mb-6 overflow-x-auto">
          {filters.map((filter) => (
            <Button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={cn(
                "px-4 py-2 rounded-full whitespace-nowrap",
                activeFilter === filter.id
                  ? "bg-scotland-blue text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              )}
            >
              {filter.label}
            </Button>
          ))}
        </div>

        {/* News Feed */}
        <div className="space-y-6">
          {displayNews.length === 0 ? (
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-gray-600">No news articles found for this category</p>
              </CardContent>
            </Card>
          ) : (
            displayNews.map((article: any, index: number) => (
              <Card key={article.id} className="overflow-hidden">
                {index === 0 && article.badge === "BREAKING" ? (
                  // Featured News Article (First breaking news item)
                  <>
                    <img
                      src={article.imageUrl}
                      alt={article.title}
                      className="w-full h-48 object-cover"
                    />
                    
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-3 mb-3">
                        <Badge className={`${getBadgeColor(article.badge)} text-white text-xs font-bold`}>
                          {article.badge}
                        </Badge>
                        <span className="text-sm text-gray-500">{article.category}</span>
                        <span className="text-sm text-gray-500">{getTimeAgo(article.publishedAt)}</span>
                      </div>
                      
                      <h3 className="text-xl font-bold text-scotland-dark mb-3">{article.title}</h3>
                      <p className="text-gray-700 mb-4">{article.summary}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <Button variant="ghost" size="sm" className="text-scotland-blue hover:text-blue-800 transition-colors p-0">
                            <Share className="w-4 h-4 mr-1" />
                            Share
                          </Button>
                          <Button variant="ghost" size="sm" className="text-scotland-blue hover:text-blue-800 transition-colors p-0">
                            <Bookmark className="w-4 h-4 mr-1" />
                            Save
                          </Button>
                        </div>
                        <Button variant="link" className="text-scotland-blue font-semibold hover:text-blue-800 transition-colors p-0">
                          Read More
                          <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      </div>
                    </CardContent>
                  </>
                ) : (
                  // Regular News Articles
                  <div className="md:flex">
                    <div className="md:w-1/3">
                      <img
                        src={article.imageUrl}
                        alt={article.title}
                        className="w-full h-48 md:h-full object-cover"
                      />
                    </div>
                    
                    <div className="md:w-2/3 p-6">
                      <div className="flex items-center space-x-3 mb-3">
                        <Badge className={`${getBadgeColor(article.badge)} text-white text-xs font-bold`}>
                          {article.badge}
                        </Badge>
                        <span className="text-sm text-gray-500">{getTimeAgo(article.publishedAt)}</span>
                      </div>
                      
                      <h3 className="text-lg font-bold text-scotland-dark mb-2">{article.title}</h3>
                      <p className="text-gray-700 mb-3">{article.summary}</p>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">By: {article.author}</span>
                        <Button variant="link" className="text-scotland-blue font-medium hover:text-blue-800 transition-colors p-0">
                          Read Full Story
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </Card>
            ))
          )}
        </div>
      </main>

      <BottomNavigation activeTab="news" />
    </div>
  );
}
