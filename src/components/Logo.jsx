import React from 'react';
import { Palette, Sparkles } from 'lucide-react';

const Logo = ({ size = 'default' }) => {
  const sizes = {
    small: { container: 'w-10 h-10', icon: 'w-5 h-5', text: 'text-lg' },
    default: { container: 'w-16 h-16', icon: 'w-8 h-8', text: 'text-2xl' },
    large: { container: 'w-24 h-24', icon: 'w-12 h-12', text: 'text-4xl' }
  };

  const currentSize = sizes[size];

  return (
    <div className="flex items-center space-x-3">
      <div className="relative group">
        <div className={`${currentSize.container} bg-gradient-to-br from-violet-500 via-purple-500 to-fuchsia-500 rounded-2xl flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-all duration-300 relative overflow-hidden`}>
          {/* Animated background */}
          <div className="absolute inset-0 bg-gradient-to-br from-violet-400 via-purple-400 to-fuchsia-400 animate-pulse opacity-50"></div>
          
          {/* Main icon */}
          <div className="relative z-10 flex items-center justify-center">
            <Palette className={`${currentSize.icon} text-white animate-pulse`} />
            <Sparkles className="w-3 h-3 text-yellow-300 absolute -top-1 -right-1 animate-bounce" />
          </div>
        </div>
        
        {/* Glow effect */}
        <div className={`absolute inset-0 ${currentSize.container} bg-gradient-to-br from-violet-400 via-purple-400 to-fuchsia-400 rounded-2xl blur-xl opacity-40 -z-10 group-hover:opacity-60 transition-opacity duration-300`}></div>
      </div>
      
      <div className="flex flex-col">
        <h1 className={`${currentSize.text} font-bold bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 bg-clip-text text-transparent`}>
          PromptCraft
        </h1>
        {size === 'large' && (
          <p className="text-slate-500 text-sm font-medium">AI-Powered Creativity</p>
        )}
      </div>
    </div>
  );
};

export default Logo;