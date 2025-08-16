import { Button } from "@/components/ui/button";
import { Search, Bell, Shield } from "lucide-react";

export default function TopHeader() {
  return (
    <header className="bg-scotland-dark text-white p-4 shadow-lg sticky top-0 z-50">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-scotland-orange rounded-full flex items-center justify-center">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <span className="font-bold text-lg">SCOTLAND FC</span>
        </div>
        
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="icon"
            className="p-2 hover:bg-scotland-blue rounded-lg transition-colors text-white hover:text-white"
          >
            <Search className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="p-2 hover:bg-scotland-blue rounded-lg transition-colors text-white hover:text-white relative"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-xs rounded-full w-5 h-5 flex items-center justify-center text-white">
              3
            </span>
          </Button>
        </div>
      </div>
    </header>
  );
}
