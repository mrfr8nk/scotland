import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function FeaturedShows() {
  const { data: shows = [] } = useQuery({
    queryKey: ["/api/videos"],
    select: (data: any[]) => data.filter(video => 
      video.type === 'interview' || video.type === 'documentary'
    ).slice(0, 2)
  });

  const defaultShows = [
    {
      id: 'default-1',
      title: "Manager's Weekly Review",
      description: "Exclusive insights from the touchline",
      thumbnailUrl: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      type: 'interview',
      badge: 'NEW'
    },
    {
      id: 'default-2',
      title: "History of Our Ground",
      description: "5-part documentary series",
      thumbnailUrl: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      type: 'documentary',
      badge: 'SERIES'
    }
  ];

  const displayShows = shows.length > 0 ? shows : defaultShows;

  return (
    <section className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-scotland-dark">Featured Shows</h3>
        <button className="text-scotland-blue font-medium">View All</button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {displayShows.map((show: any) => (
          <Card key={show.id} className="overflow-hidden">
            <div className="relative">
              <img
                src={show.thumbnailUrl}
                alt={show.title}
                className="w-full h-32 object-cover"
              />
              
              <div className="absolute top-2 left-2">
                <Badge 
                  className={
                    show.badge === 'NEW' || show.type === 'interview'
                      ? "bg-scotland-orange text-white"
                      : "bg-scotland-blue text-white"
                  }
                >
                  {show.badge || (show.type === 'interview' ? 'NEW' : 'SERIES')}
                </Badge>
              </div>
            </div>
            
            <CardContent className="p-4">
              <h4 className="font-bold text-scotland-dark mb-2">{show.title}</h4>
              <p className="text-gray-600 text-sm">{show.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
