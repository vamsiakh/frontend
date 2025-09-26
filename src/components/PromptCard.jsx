import React, { useState } from 'react';
import { Copy, Check, Eye, Heart } from 'lucide-react';

const PromptCard = ({ prompt }) => {
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState(false);

  const handleCopy = async (e) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(prompt.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleLike = (e) => {
    e.stopPropagation();
    setLiked(!liked);
  };

  return (
    <div className="group relative bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer overflow-hidden border border-white/20">
      {/* Hover Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl"></div>
      
      {/* Image Container */}
      <div className="relative overflow-hidden rounded-t-3xl">
        <img 
          src={prompt.image} 
          alt={prompt.category}
          className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-700"
        />
        
        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Floating Action Buttons */}
        <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <button
            onClick={handleLike}
            className={`p-3 rounded-full backdrop-blur-lg transition-all duration-300 ${
              liked 
                ? 'bg-red-500 text-white shadow-lg' 
                : 'bg-white/90 text-slate-600 hover:bg-white hover:text-red-500'
            }`}
          >
            <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
          </button>
          
          <button className="p-3 bg-white/90 backdrop-blur-lg text-slate-600 hover:bg-white hover:text-indigo-600 rounded-full transition-all duration-300">
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 p-6">
        <div className="flex items-center justify-between mb-4">
          <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 border border-indigo-200">
            {prompt.category}
          </span>
          
          <button
            onClick={handleCopy}
            className={`group/copy p-2.5 rounded-xl transition-all duration-300 ${
              copied 
                ? 'bg-green-100 text-green-600' 
                : 'bg-slate-100 text-slate-500 hover:bg-indigo-100 hover:text-indigo-600'
            }`}
            title="Copy prompt"
          >
            {copied ? (
              <Check className="w-4 h-4 animate-bounce" />
            ) : (
              <Copy className="w-4 h-4 group-hover/copy:scale-110 transition-transform" />
            )}
          </button>
        </div>
        
        <p className="text-slate-600 text-sm leading-relaxed line-clamp-4 group-hover:text-slate-700 transition-colors">
          {prompt.prompt}
        </p>
        
        {/* Bottom Action Bar */}
        <div className="mt-4 pt-4 border-t border-slate-100 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Click to view details</span>
            <span className="font-medium">AI Generated</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromptCard;