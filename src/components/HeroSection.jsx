import React, { useState, useEffect } from 'react';
import { ArrowRight, Zap, Star, Users, TrendingUp } from 'lucide-react';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';

const HeroSection = ({ onGetStarted }) => {
  const [currentStat, setCurrentStat] = useState(0);
  
  const stats = [
    { label: 'AI Prompts', value: '10,000+', icon: Zap },
    { label: 'Happy Users', value: '25,000+', icon: Users },
    { label: 'Success Rate', value: '99.9%', icon: Star },
    { label: 'Daily Growth', value: '500+', icon: TrendingUp }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % stats.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-900 overflow-hidden">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-float opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-blue-200/30 to-purple-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-pink-200/30 to-orange-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-indigo-200/20 to-purple-200/20 rounded-full blur-3xl animate-pulse"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 flex justify-between items-center p-6">
        <Logo size="default" />
        <ThemeToggle />
      </header>

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-[80vh] px-6">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Title */}
          <div className="mb-8">
            <h1 className="text-6xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 bg-clip-text text-transparent">
                Craft Perfect
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                AI Prompts
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 font-medium max-w-2xl mx-auto leading-relaxed">
              Discover thousands of professionally crafted AI prompts for stunning image generation. 
              Turn your creative vision into reality.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button 
              onClick={onGetStarted}
              className="group bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-purple-500/25 transform hover:scale-105 transition-all duration-300"
            >
              <span className="flex items-center justify-center space-x-2">
                <span>Get Started Free</span>
                <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            
            <button className="group bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg text-slate-700 dark:text-slate-300 px-8 py-4 rounded-2xl font-bold text-lg border border-white/20 dark:border-slate-700/20 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
              <span className="flex items-center justify-center space-x-2">
                <span>Watch Demo</span>
                <Zap className="w-5 h-5 text-purple-600 animate-pulse" />
              </span>
            </button>
          </div>

          {/* Animated Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              const isActive = currentStat === index;
              
              return (
                <div 
                  key={index}
                  className={`bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg rounded-2xl p-6 border border-white/20 dark:border-slate-700/20 shadow-xl transition-all duration-500 ${
                    isActive ? 'scale-105 shadow-2xl ring-2 ring-purple-500/50' : ''
                  }`}
                >
                  <div className="flex flex-col items-center space-y-2">
                    <IconComponent className={`w-8 h-8 ${isActive ? 'text-purple-600 animate-bounce' : 'text-slate-600 dark:text-slate-400'}`} />
                    <div className={`text-2xl font-bold ${isActive ? 'text-purple-600' : 'text-slate-800 dark:text-slate-200'}`}>
                      {stat.value}
                    </div>
                    <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                      {stat.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;