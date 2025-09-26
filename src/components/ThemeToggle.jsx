import React, { useState, useEffect } from 'react';
import { Sun, Moon, Sparkles } from 'lucide-react';

const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const theme = localStorage.getItem('theme');
    setIsDark(theme === 'dark');
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', newTheme);
  };

  return (
    <button
      onClick={toggleTheme}
      className="relative p-3 bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg rounded-2xl border border-white/20 dark:border-slate-700/20 shadow-xl hover:shadow-2xl transition-all duration-300 group overflow-hidden"
    >
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-purple-600/20 dark:from-blue-400/20 dark:to-purple-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      {/* Icon container */}
      <div className="relative z-10 flex items-center justify-center">
        {isDark ? (
          <div className="flex items-center space-x-1">
            <Sun className="w-5 h-5 text-yellow-500 animate-spin" />
            <Sparkles className="w-3 h-3 text-yellow-400 animate-pulse" />
          </div>
        ) : (
          <div className="flex items-center space-x-1">
            <Moon className="w-5 h-5 text-slate-700 animate-pulse" />
            <Sparkles className="w-3 h-3 text-purple-500 animate-bounce" />
          </div>
        )}
      </div>
    </button>
  );
};

export default ThemeToggle;