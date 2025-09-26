import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Search, Filter, Grid, List, Home } from 'lucide-react';
import TopBanner from '../components/TopBanner';
import CategoryTabs from '../components/CategoryTabs';
import PromptCard from '../components/PromptCard';
import Sidebar from '../components/Sidebar';
import Logo from '../components/Logo';
import ThemeToggle from '../components/ThemeToggle';
import { getCategoryPrompts, getPromptCount } from '../data/mockPrompts';

const CategoryPage = () => {
  const { category: urlCategory } = useParams();
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState(urlCategory || 'all');
  const [prompts, setPrompts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');

  useEffect(() => {
    setActiveCategory(urlCategory || 'all');
  }, [urlCategory]);

  useEffect(() => {
    const categoryPrompts = getCategoryPrompts(activeCategory);
    setPrompts(categoryPrompts);
  }, [activeCategory]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    navigate(`/category/${category}`);
  };

  const getCategoryTitle = () => {
    if (activeCategory === 'all') return 'All Prompts';
    return `${activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)} Prompts`;
  };

  const getCategoryIcon = () => {
    switch (activeCategory) {
      case 'men': return '👨';
      case 'women': return '👩';
      case 'couple': return '💕';
      case 'kids': return '👶';
      default: return '🎨';
    }
  };

  const promptCount = getPromptCount(activeCategory);
  const filteredPrompts = prompts.filter(prompt => 
    prompt.prompt.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-200/20 to-purple-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-r from-pink-200/20 to-orange-200/20 rounded-full blur-3xl"></div>
      </div>

      <TopBanner />
      
      {/* Navigation Header */}
      <header className="relative z-10 bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg border-b border-white/20 dark:border-slate-700/20">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <button 
            onClick={() => navigate('/')}
            className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
          >
            <Logo size="small" />
          </button>
          
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => navigate('/')}
              className="flex items-center space-x-2 px-4 py-2 bg-white/50 dark:bg-slate-700/50 backdrop-blur-lg rounded-xl hover:bg-white/70 dark:hover:bg-slate-700/70 transition-all"
            >
              <Home className="w-4 h-4" />
              <span className="font-medium">Home</span>
            </button>
            <ThemeToggle />
          </div>
        </div>
      </header>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-10">
        {/* Header Section */}
        <div className="mb-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
            <CategoryTabs 
              activeCategory={activeCategory} 
              onCategoryChange={handleCategoryChange} 
            />
            
            {/* Search and View Controls */}
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search prompts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-3 bg-white/70 backdrop-blur-lg border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent transition-all w-64"
                />
              </div>
              
              <div className="flex bg-white/70 backdrop-blur-lg rounded-xl p-1 border border-white/20">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-indigo-500 text-white' : 'text-slate-600 hover:text-indigo-600'}`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-indigo-500 text-white' : 'text-slate-600 hover:text-indigo-600'}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Category Header */}
          <div className="bg-white/70 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-xl mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="text-4xl">{getCategoryIcon()}</div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-800 to-indigo-800 bg-clip-text text-transparent">
                    {getCategoryTitle()}
                  </h1>
                  <p className="text-slate-600 mt-1">
                    Discover amazing AI-generated prompts in this category
                  </p>
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-2xl font-bold text-indigo-600">{filteredPrompts.length}</div>
                <div className="text-sm text-slate-500">Available prompts</div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Main Content */}
          <div className="flex-1">
            {/* Prompts Grid */}
            <div className={`${
              viewMode === 'grid' 
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8' 
                : 'space-y-6'
            }`}>
              {filteredPrompts.map((prompt) => (
                <PromptCard key={prompt.id} prompt={prompt} viewMode={viewMode} />
              ))}
            </div>

            {filteredPrompts.length === 0 && (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">No prompts found</h3>
                <p className="text-slate-600">Try adjusting your search or browse a different category.</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <Sidebar />
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;