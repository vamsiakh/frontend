import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Crown, Flame, Star } from 'lucide-react';
import PromptCard from './PromptCard';
import { mockPrompts } from '../data/mockPrompts';

const FeaturedPrompts = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Get featured prompts (first 2 from each category)
  const featuredPrompts = Object.values(mockPrompts).flat().slice(0, 6);
  
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(featuredPrompts.length / 3));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + Math.ceil(featuredPrompts.length / 3)) % Math.ceil(featuredPrompts.length / 3));
  };

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-white to-slate-50 dark:from-slate-800 dark:to-slate-900">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Crown className="w-8 h-8 text-yellow-500 animate-bounce" />
            <h2 className="text-4xl font-bold bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent">
              Featured Prompts
            </h2>
            <Flame className="w-8 h-8 text-orange-500 animate-pulse" />
          </div>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Handpicked by our experts - the most popular and effective AI prompts
          </p>
        </div>

        {/* Trending Indicators */}
        <div className="flex justify-center space-x-6 mb-12">
          <div className="flex items-center space-x-2 bg-gradient-to-r from-red-500 to-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold">
            <Flame className="w-4 h-4" />
            <span>Trending Now</span>
          </div>
          <div className="flex items-center space-x-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold">
            <Star className="w-4 h-4" />
            <span>Most Popular</span>
          </div>
          <div className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-bold">
            <Crown className="w-4 h-4" />
            <span>Editor's Choice</span>
          </div>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div className="overflow-hidden rounded-3xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {Array.from({ length: Math.ceil(featuredPrompts.length / 3) }).map((_, slideIndex) => (
                <div key={slideIndex} className="w-full flex-shrink-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-4">
                    {featuredPrompts
                      .slice(slideIndex * 3, slideIndex * 3 + 3)
                      .map((prompt) => (
                        <div key={prompt.id} className="relative">
                          <div className="absolute -top-3 -right-3 z-20">
                            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white p-2 rounded-full shadow-lg animate-bounce">
                              <Crown className="w-4 h-4" />
                            </div>
                          </div>
                          <PromptCard prompt={prompt} />
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg p-3 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110"
          >
            <ChevronLeft className="w-6 h-6 text-slate-700 dark:text-slate-300" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg p-3 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110"
          >
            <ChevronRight className="w-6 h-6 text-slate-700 dark:text-slate-300" />
          </button>
        </div>

        {/* Slide Indicators */}
        <div className="flex justify-center space-x-2 mt-8">
          {Array.from({ length: Math.ceil(featuredPrompts.length / 3) }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentSlide === index
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 scale-125'
                  : 'bg-slate-300 dark:bg-slate-600 hover:bg-slate-400 dark:hover:bg-slate-500'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedPrompts;