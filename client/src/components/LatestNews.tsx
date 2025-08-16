import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";

export default function LatestNews() {
  const { data: news = [] } = useQuery({
    queryKey: ["/api/news"],
    select: (data: any[]) => data.slice(0, 3)
  });

  const defaultNews = [
    {
      id: 'default-1',
      title: "New Signing Confirmed",
      summary: "Scotland FC announces the signing of midfielder from Championship...",
      imageUrl: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=120",
      publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() // 2 hours ago
    },
    {
      id: 'default-2',
      title: "Match Preview: Rangers Away",
      summary: "Everything you need to know ahead of tomorrow's crucial fixture...",
      imageUrl: "https://images.unsplash.com/photo-1459865264687-595d652de67e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=120",
      publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString() // 5 hours ago
    },
    {
      id: 'default-3',
      title: "Injury Update: Captain Returns",
      summary: "Medical team confirms captain fit for weekend fixture after...",
      imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=120",
      publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString() // 1 day ago
    }
  ];

  const displayNews = news.length > 0 ? news : defaultNews;

  const getTimeAgo = (dateString: string) => {
    const now = new Date();
    const published = new Date(dateString);
    const diffInHours = Math.floor((now.getTime() - published.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    return `${Math.floor(diffInHours / 24)} day${Math.floor(diffInHours / 24) > 1 ? 's' : ''} ago`;
  };

  return (
    <section className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-scotland-dark">Latest News</h3>
        <button className="text-scotland-blue font-medium">View All</button>
      </div>
      
      <div className="space-y-4">
        {displayNews.map((article: any) => (
          <Card key={article.id}>
            <CardContent className="p-4">
              <div className="flex space-x-4">
                <img
                  src={article.imageUrl}
                  alt={article.title}
                  className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                />
                
                <div className="flex-1">
                  <h4 className="font-bold text-scotland-dark mb-1">{article.title}</h4>
                  <p className="text-gray-600 text-sm mb-2">{article.summary}</p>
                  <span className="text-xs text-gray-500">{getTimeAgo(article.publishedAt)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
