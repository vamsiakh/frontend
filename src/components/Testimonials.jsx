import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Chen",
      role: "Digital Artist",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
      content: "PromptCraft has revolutionized my creative workflow. The quality of prompts is incredible!",
      rating: 5,
      featured: true
    },
    {
      id: 2,
      name: "Marcus Rodriguez",
      role: "Content Creator",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      content: "The best AI prompt library I've ever used. Professional quality results every time.",
      rating: 5,
      featured: false
    },
    {
      id: 3,
      name: "Emma Thompson",
      role: "Brand Designer",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      content: "Game-changer for my design projects. The variety and quality are unmatched.",
      rating: 5,
      featured: true
    }
  ];

  return (
    <section className="py-20 px-6 bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 dark:from-slate-900 dark:via-purple-900/20 dark:to-pink-900/20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
              Loved by Creators
            </span>
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Join thousands of satisfied creators who trust PromptCraft for their AI generation needs
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className={`relative bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg rounded-3xl p-8 border border-white/20 dark:border-slate-700/20 shadow-xl hover:shadow-2xl transition-all duration-300 ${
                testimonial.featured ? 'lg:scale-105 ring-2 ring-purple-500/50' : ''
              }`}
            >
              {/* Featured Badge */}
              {testimonial.featured && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    ⭐ Featured
                  </div>
                </div>
              )}

              {/* Quote Icon */}
              <div className="mb-6">
                <Quote className="w-8 h-8 text-purple-500 opacity-50" />
              </div>

              {/* Content */}
              <p className="text-slate-700 dark:text-slate-300 mb-6 leading-relaxed text-lg">
                "{testimonial.content}"
              </p>

              {/* Rating */}
              <div className="flex items-center space-x-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center space-x-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-purple-500/50"
                />
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <div className="flex justify-center items-center space-x-8 opacity-60">
            <div className="flex items-center space-x-2">
              <Star className="w-5 h-5 text-yellow-500" />
              <span className="text-slate-600 dark:text-slate-400 font-medium">4.9/5 Rating</span>
            </div>
            <div className="w-1 h-1 bg-slate-400 rounded-full"></div>
            <span className="text-slate-600 dark:text-slate-400 font-medium">25,000+ Happy Users</span>
            <div className="w-1 h-1 bg-slate-400 rounded-full"></div>
            <span className="text-slate-600 dark:text-slate-400 font-medium">99.9% Satisfaction</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;