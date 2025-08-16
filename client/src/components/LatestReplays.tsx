import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Play, Star, Bookmark } from "lucide-react";

export default function LatestReplays() {
  const { data: replays = [] } = useQuery({
    queryKey: ["/api/videos"],
    select: (data: any[]) => data.filter(video => video.type === 'replay').slice(0, 3)
  });

  return (
    <section className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-scotland-dark">Latest Replays</h3>
        <Button variant="link" className="text-scotland-blue font-medium p-0">
          View All
        </Button>
      </div>
      
      <div className="space-y-4">
        {replays.length === 0 ? (
          <Card>
            <CardContent className="p-6 text-center">
              <Play className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600">No replays available</p>
            </CardContent>
          </Card>
        ) : (
          replays.map((replay: any) => (
            <Card key={replay.id} className="overflow-hidden">
              <div className="relative">
                <img
                  src={replay.thumbnailUrl || "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"}
                  alt={replay.title}
                  className="w-full h-40 object-cover"
                />
                
                <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                  <Button
                    size="icon"
                    className="bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full p-4 transition-all transform hover:scale-110"
                  >
                    <Play className="w-6 h-6 text-white" />
                  </Button>
                </div>
                
                <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                  {replay.duration || "90:00"}
                </div>
              </div>
              
              <CardContent className="p-4">
                <h4 className="font-bold text-scotland-dark mb-2">{replay.title}</h4>
                <p className="text-gray-600 text-sm mb-3">
                  {replay.description || "Match replay"} • {new Date(replay.publishedAt).toLocaleDateString()}
                </p>
                
                <div className="flex space-x-2">
                  <Button className="flex-1 bg-scotland-blue hover:bg-blue-800 text-white font-semibold py-2 px-4 rounded-lg transition-all">
                    <Play className="w-4 h-4 mr-2" />
                    Full Match
                  </Button>
                  <Button className="flex-1 bg-scotland-orange hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg transition-all">
                    <Star className="w-4 h-4 mr-2" />
                    Highlights
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </section>
  );
}
