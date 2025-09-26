import React from 'react';
import { Tag, Zap, Star, ArrowRight, Gift } from 'lucide-react';

const Sidebar = () => {
  return (
    <div className="w-80 space-y-6">
      {/* Main Deals Card */}
      <div className="relative overflow-hidden bg-gradient-to-br from-orange-400 via-pink-500 to-purple-600 rounded-3xl p-8 text-white shadow-2xl">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-300/30 via-pink-400/30 to-purple-500/30 animate-pulse"></div>
        
        {/* Content */}
        <div className="relative z-10">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
              <Gift className="w-6 h-6 animate-bounce" />
            </div>
            <h3 className="text-xl font-bold">Best Deals, All Products</h3>
          </div>
          
          <div className="space-y-3 mb-8">
            <div className="flex items-center space-x-2">
              <Zap className="w-4 h-4 text-yellow-300" />
              <p className="text-sm font-medium">Instant deal alerts during sales</p>
            </div>
            <div className="flex items-center space-x-2">
              <Star className="w-4 h-4 text-yellow-300" />
              <p className="text-sm font-medium">Never miss a discount again!</p>
            </div>
          </div>
          
          <button className="group w-full bg-white text-orange-600 font-bold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl">
            <span className="flex items-center justify-center space-x-2">
              <span>Join Now</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </div>
      </div>

      {/* Stats Card */}
      <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-xl">
        <h4 className="font-bold text-slate-800 mb-4 flex items-center space-x-2">
          <Tag className="w-5 h-5 text-indigo-600" />
          <span>Platform Stats</span>
        </h4>
        
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-slate-600">Total Prompts</span>
            <span className="font-bold text-slate-800">124+</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-600">Categories</span>
            <span className="font-bold text-slate-800">4</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-600">Users</span>
            <span className="font-bold text-slate-800">2.5k+</span>
          </div>
        </div>
      </div>

      {/* Tips Card */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-100">
        <h4 className="font-bold text-indigo-800 mb-3">💡 Pro Tip</h4>
        <p className="text-sm text-indigo-700 leading-relaxed">
          Copy prompts and modify them with your own creative touches for the best AI-generated results!
        </p>
      </div>
    </div>
  );
};

export default Sidebar;