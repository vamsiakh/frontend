import React from 'react';
import { Users, User, Heart, Baby, Grid3X3 } from 'lucide-react';

const CategoryTabs = ({ activeCategory, onCategoryChange }) => {
  const categories = [
    { id: 'all', label: 'All Prompts', icon: Grid3X3 },
    { id: 'men', label: 'Men', icon: User },
    { id: 'women', label: 'Women', icon: Users },
    { id: 'couple', label: 'Couple', icon: Heart },
    { id: 'kids', label: 'Kids', icon: Baby }
  ];

  return (
    <div className="flex space-x-2 bg-white/70 backdrop-blur-lg p-2 rounded-2xl border border-white/20 shadow-xl">
      {categories.map((category) => {
        const IconComponent = category.icon;
        const isActive = activeCategory === category.id;
        
        return (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`relative flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 ${
              isActive
                ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg'
                : 'text-slate-600 hover:text-slate-800 hover:bg-white/50'
            }`}
          >
            {isActive && (
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 to-purple-500 rounded-xl blur-lg opacity-50 -z-10"></div>
            )}
            <IconComponent className={`w-4 h-4 ${isActive ? 'animate-pulse' : ''}`} />
            <span>{category.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default CategoryTabs;