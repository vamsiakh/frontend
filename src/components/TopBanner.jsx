import React from 'react';
import { Sparkles, Zap } from 'lucide-react';

const TopBanner = () => {
  return (
    <div className="relative bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/50 via-purple-500/50 to-pink-500/50 animate-pulse"></div>
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto py-4 px-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                <Sparkles className="w-5 h-5 animate-spin" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-lg">Join our Deals Channel</span>
                  <Zap className="w-4 h-4 text-yellow-300 animate-bounce" />
                </div>
                <div className="text-sm opacity-90">Instant alerts on the hottest sales & exclusive content</div>
              </div>
            </div>
          </div>
          
          <button className="group bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 px-6 py-3 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
            <span className="flex items-center space-x-2">
              <span>Join Now</span>
              <div className="transform group-hover:translate-x-1 transition-transform">↗</div>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TopBanner;