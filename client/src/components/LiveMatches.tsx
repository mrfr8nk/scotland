import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Play, Bell, Calendar, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export default function LiveMatches() {
  const { data: liveMatches = [] } = useQuery({
    queryKey: ["/api/matches/live"],
  });

  const { data: upcomingMatches = [] } = useQuery({
    queryKey: ["/api/matches/upcoming"],
  });

  const allMatches = [...liveMatches, ...upcomingMatches.slice(0, 2)];

  return (
    <section className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-scotland-dark">Live & Upcoming</h3>
        <Button variant="link" className="text-scotland-blue font-medium p-0">
          View All
        </Button>
      </div>
      
      <div className="flex space-x-4 overflow-x-auto pb-2">
        {allMatches.length === 0 ? (
          <Card className="flex-shrink-0 min-w-80">
            <CardContent className="p-6 text-center">
              <Clock className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600">No matches scheduled</p>
            </CardContent>
          </Card>
        ) : (
          allMatches.map((match: any) => (
            <Card 
              key={match.id} 
              className={cn(
                "flex-shrink-0 min-w-80",
                match.isLive && "border-2 border-red-500"
              )}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  {match.isLive ? (
                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold animate-pulse">
                      <div className="w-2 h-2 bg-white rounded-full inline-block mr-1"></div>
                      LIVE
                    </span>
                  ) : (
                    <span className="bg-scotland-blue text-white px-3 py-1 rounded-full text-sm font-bold">
                      {new Date(match.matchDate).toLocaleDateString()}
                    </span>
                  )}
                  {match.isLive && (
                    <span className="text-red-500 font-bold">{match.minute}'</span>
                  )}
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-scotland-blue rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">SFC</span>
                    </div>
                    <div>
                      <p className="font-bold text-scotland-dark">Scotland FC</p>
                      <p className="text-sm text-gray-500">Home</p>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    {match.status === 'finished' || match.isLive ? (
                      <p className="text-2xl font-bold text-scotland-dark">
                        {match.homeScore} - {match.awayScore}
                      </p>
                    ) : (
                      <p className="text-lg font-bold text-gray-400">VS</p>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div>
                      <p className="font-bold text-scotland-dark text-right">Opponent</p>
                      <p className="text-sm text-gray-500 text-right">Away</p>
                    </div>
                    <div className="w-12 h-12 bg-gray-400 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">OPP</span>
                    </div>
                  </div>
                </div>
                
                {match.isLive ? (
                  <Button className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-lg transition-all">
                    <Play className="w-4 h-4 mr-2" />
                    Watch Live
                  </Button>
                ) : (
                  <Button className="w-full bg-scotland-orange hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition-all">
                    <Bell className="w-4 h-4 mr-2" />
                    Set Reminder
                  </Button>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </section>
  );
}
