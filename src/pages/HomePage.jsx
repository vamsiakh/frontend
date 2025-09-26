import React from 'react';
import { useNavigate } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import FeaturedPrompts from '../components/FeaturedPrompts';
import Testimonials from '../components/Testimonials';

const HomePage = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/category/all');
  };

  return (
    <div className="min-h-screen">
      <HeroSection onGetStarted={handleGetStarted} />
      <FeaturedPrompts />
      <Testimonials />
    </div>
  );
};

export default HomePage;