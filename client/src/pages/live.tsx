import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import TopHeader from "@/components/TopHeader";
import BottomNavigation from "@/components/BottomNavigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Play, Bell, Calendar, Info, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Live() {
  const [activeFilter, setActiveFilter] = useState("All");

  const { data: liveMatches = [] } = useQuery({
    queryKey: ["/api/matches/live"],
  });

  const { data: upcomingMatches = [] } = useQuery({
    queryKey: ["/api/matches/upcoming"],
  });

  const filters = ["All", "First Team", "U21", "Women"];

  return (
    <div className="min-h-screen bg-scotland-light">
      <TopHeader />
      
      <main className="pb-20 p-4">
        <h2 className="text-2xl font-bold text-scotland-dark mb-6">Live Matches</h2>
        
        {/* Team Filter Tabs */}
        <div className="flex space-x-2 mb-6 overflow-x-auto">
          {filters.map((filter) => (
            <Button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "px-4 py-2 rounded-full whitespace-nowrap",
                activeFilter === filter
                  ? "bg-scotland-blue text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              )}
            >
              {filter}
            </Button>
          ))}
        </div>

        {/* Current Live Match */}
        {liveMatches.length > 0 ? (
          <Card className="bg-gradient-to-r from-red-500 to-red-600 text-white mb-6">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="bg-white text-red-500 px-3 py-1 rounded-full text-sm font-bold animate-pulse">
                  <div className="w-2 h-2 bg-red-500 rounded-full inline-block mr-1"></div>
                  LIVE NOW
                </span>
                <span className="text-lg font-bold">67' + 2'</span>
              </div>
              
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold mb-2">Scottish Premier League</h3>
                <div className="flex items-center justify-center space-x-8">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-xl font-bold">SFC</span>
                    </div>
                    <p className="font-semibold">Scotland FC</p>
                  </div>
                  
                  <div className="text-center">
                    <p className="text-4xl font-bold mb-2">2 - 1</p>
                    <p className="text-sm opacity-75">67th minute</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-xl font-bold">HRT</span>
                    </div>
                    <p className="font-semibold">Hearts</p>
                  </div>
                </div>
              </div>
              
              <Button className="w-full bg-white text-red-500 hover:bg-gray-100 font-bold py-3 rounded-lg transition-all text-lg h-auto">
                <Play className="w-5 h-5 mr-2" />
                Watch Live Stream
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Card className="mb-6">
            <CardContent className="p-6 text-center">
              <Clock className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-gray-600 mb-2">No Live Matches</h3>
              <p className="text-gray-500">Check back later for live coverage</p>
            </CardContent>
          </Card>
        )}

        {/* Upcoming Matches */}
        <h3 className="text-xl font-bold text-scotland-dark mb-4">Upcoming Matches</h3>
        
        <div className="space-y-4">
          {upcomingMatches.length === 0 ? (
            <Card>
              <CardContent className="p-6 text-center">
                <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600">No upcoming matches scheduled</p>
              </CardContent>
            </Card>
          ) : (
            upcomingMatches.map((match: any) => (
              <Card key={match.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-scotland-blue text-white px-3 py-1 rounded-full text-sm font-bold">
                      {new Date(match.matchDate).toLocaleDateString()} {new Date(match.matchDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    <span className="text-sm text-gray-500">{match.competition}</span>
                  </div>
                  
                  <div className="flex items-center justify-center space-x-6 mb-4">
                    <div className="text-center flex-1">
                      <div className="w-12 h-12 bg-scotland-blue rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-white font-bold text-sm">SFC</span>
                      </div>
                      <p className="font-bold text-scotland-dark">Scotland FC</p>
                      <p className="text-xs text-gray-500">Home</p>
                    </div>
                    
                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-400">VS</p>
                      <div className="bg-scotland-orange text-white px-2 py-1 rounded text-xs mt-1">
                        <Clock className="w-3 h-3 inline mr-1" />
                        {Math.floor((new Date(match.matchDate).getTime() - new Date().getTime()) / (1000 * 60 * 60))}h
                      </div>
                    </div>
                    
                    <div className="text-center flex-1">
                      <div className="w-12 h-12 bg-gray-400 rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-white font-bold text-sm">OPP</span>
                      </div>
                      <p className="font-bold text-scotland-dark">Opponent</p>
                      <p className="text-xs text-gray-500">Away</p>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button className="flex-1 bg-scotland-orange hover:bg-orange-600 text-white font-semibold py-2 rounded-lg transition-all">
                      <Bell className="w-4 h-4 mr-2" />
                      Remind Me
                    </Button>
                    <Button variant="outline" className="flex-1 border-2 border-scotland-blue text-scotland-blue hover:bg-scotland-blue hover:text-white font-semibold py-2 rounded-lg transition-all">
                      <Info className="w-4 h-4 mr-2" />
                      Preview
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </main>

      <BottomNavigation activeTab="live" />
    </div>
  );
}
