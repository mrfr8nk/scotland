import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import TopHeader from "@/components/TopHeader";
import BottomNavigation from "@/components/BottomNavigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Play, Star, Bookmark, Share } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Replays() {
  const [teamFilter, setTeamFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("month");
  const [competitionFilter, setCompetitionFilter] = useState("all");

  const { data: replays = [] } = useQuery({
    queryKey: ["/api/videos"],
    select: (data: any[]) => data.filter(video => video.type === 'replay' || video.type === 'highlight')
  });

  const defaultReplays = [
    {
      id: 'default-1',
      title: "Scotland FC 3-1 Hearts",
      description: "Scottish Premier League • Hampden Park",
      thumbnailUrl: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      duration: "95:32",
      type: "replay",
      publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      status: "WIN"
    },
    {
      id: 'default-2',
      title: "Rangers 2-2 Scotland FC",
      description: "Scottish Cup • Ibrox Stadium",
      thumbnailUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      duration: "93:15",
      type: "replay",
      publishedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      status: "DRAW"
    },
    {
      id: 'default-3',
      title: "Training Ground Access",
      description: "Exclusive Content • Murray Park Training Centre",
      thumbnailUrl: "https://images.unsplash.com/photo-1577223625816-7546f13df25d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      duration: "45:20",
      type: "exclusive",
      publishedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
      status: "EXCLUSIVE"
    }
  ];

  const displayReplays = replays.length > 0 ? replays : defaultReplays;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "WIN": return "bg-green-500";
      case "DRAW": return "bg-yellow-500";
      case "LOSS": return "bg-red-500";
      case "EXCLUSIVE": return "bg-scotland-orange";
      default: return "bg-gray-500";
    }
  };

  return (
    <div className="min-h-screen bg-scotland-light">
      <TopHeader />
      
      <main className="pb-20 p-4">
        <h2 className="text-2xl font-bold text-scotland-dark mb-6">Match Replays</h2>
        
        {/* Filter Bar */}
        <Card className="p-4 shadow-lg mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Team</label>
              <Select value={teamFilter} onValueChange={setTeamFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Teams" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Teams</SelectItem>
                  <SelectItem value="first">First Team</SelectItem>
                  <SelectItem value="u21">U21</SelectItem>
                  <SelectItem value="women">Women</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
              <Select value={dateFilter} onValueChange={setDateFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Last Month" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="month">Last Month</SelectItem>
                  <SelectItem value="3months">Last 3 Months</SelectItem>
                  <SelectItem value="season">This Season</SelectItem>
                  <SelectItem value="all">All Time</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Competition</label>
              <Select value={competitionFilter} onValueChange={setCompetitionFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Competitions" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Competitions</SelectItem>
                  <SelectItem value="premier">Premier League</SelectItem>
                  <SelectItem value="scottish">Scottish Cup</SelectItem>
                  <SelectItem value="league">League Cup</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Replay Cards Grid */}
        <div className="space-y-4">
          {displayReplays.map((replay: any) => (
            <Card key={replay.id} className="overflow-hidden">
              <div className="md:flex">
                <div className="md:w-1/3 relative">
                  <img
                    src={replay.thumbnailUrl}
                    alt={replay.title}
                    className="w-full h-48 md:h-full object-cover"
                  />
                  
                  <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                    <Button
                      size="icon"
                      className="bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full p-3 transition-all transform hover:scale-110"
                    >
                      <Play className="w-6 h-6 text-white" />
                    </Button>
                  </div>
                  
                  <div className="absolute bottom-3 right-3 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                    {replay.duration}
                  </div>
                  
                  <div className="absolute top-3 left-3">
                    <Badge className={`${getStatusColor(replay.status)} text-white text-xs font-bold`}>
                      {replay.status}
                    </Badge>
                  </div>
                </div>
                
                <div className="md:w-2/3 p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-scotland-dark">{replay.title}</h3>
                    <span className="text-sm text-gray-500">
                      {new Date(replay.publishedAt).toLocaleDateString()}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-3">{replay.description}</p>
                  
                  {replay.type === 'replay' && (
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-scotland-blue rounded-full flex items-center justify-center">
                          <span className="text-white text-sm font-bold">SFC</span>
                        </div>
                        <span className="font-semibold">3</span>
                      </div>
                      
                      <span className="text-gray-400">-</span>
                      
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold">1</span>
                        <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                          <span className="text-white text-sm font-bold">HRT</span>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex space-x-3">
                    <Button className="bg-scotland-blue hover:bg-blue-800 text-white font-semibold py-2 px-4 rounded-lg transition-all flex items-center">
                      <Play className="w-4 h-4 mr-2" />
                      {replay.type === 'exclusive' ? 'Watch Full' : 'Full Match'}
                    </Button>
                    {replay.type === 'replay' && (
                      <Button className="bg-scotland-orange hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg transition-all flex items-center">
                        <Star className="w-4 h-4 mr-2" />
                        Highlights
                      </Button>
                    )}
                    <Button variant="outline" className="border-2 border-gray-300 text-gray-700 hover:bg-gray-100 font-semibold py-2 px-4 rounded-lg transition-all">
                      <Bookmark className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </main>

      <BottomNavigation activeTab="replays" />
    </div>
  );
}
