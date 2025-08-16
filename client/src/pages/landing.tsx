import { Button } from "@/components/ui/button";
import { Shield, Crown, ChevronRight } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-scotland-blue to-scotland-dark flex flex-col justify-center items-center p-6">
      <div className="text-center space-y-8 max-w-md w-full">
        {/* Logo Section */}
        <div className="mb-8">
          <div className="w-32 h-32 mx-auto bg-white rounded-full flex items-center justify-center shadow-2xl mb-6">
            <Shield className="w-16 h-16 text-scotland-blue" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">SCOTLAND FC</h1>
          <p className="text-scotland-orange text-lg font-medium">Your All-Access Pass to SCOTLAND FC</p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <Button 
            onClick={() => window.location.href = '/api/login'}
            className="w-full bg-scotland-orange hover:bg-orange-600 text-white font-semibold py-4 px-6 rounded-xl transition-all transform hover:scale-105 shadow-lg h-auto"
          >
            <ChevronRight className="w-5 h-5 mr-2" />
            Login
          </Button>
          
          <Button 
            onClick={() => window.location.href = '/api/login'}
            className="w-full bg-white hover:bg-gray-100 text-scotland-blue font-semibold py-4 px-6 rounded-xl transition-all transform hover:scale-105 shadow-lg h-auto"
          >
            <Crown className="w-5 h-5 mr-2" />
            Subscribe Now
          </Button>
          
          <Button 
            onClick={() => window.location.href = '/api/login'}
            variant="outline"
            className="w-full border-2 border-white text-white hover:bg-white hover:text-scotland-blue font-semibold py-4 px-6 rounded-xl transition-all h-auto"
          >
            Continue as Guest
          </Button>
        </div>

        {/* Social Login Options */}
        <div className="flex space-x-4 justify-center mt-6">
          <Button 
            onClick={() => window.location.href = '/api/login'}
            size="icon" 
            className="bg-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all text-red-500 hover:text-red-600"
          >
            G
          </Button>
          <Button 
            onClick={() => window.location.href = '/api/login'}
            size="icon" 
            className="bg-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all text-blue-600 hover:text-blue-700"
          >
            f
          </Button>
          <Button 
            onClick={() => window.location.href = '/api/login'}
            size="icon" 
            className="bg-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all text-black hover:text-gray-800"
          >
            
          </Button>
        </div>
      </div>
    </div>
  );
}
