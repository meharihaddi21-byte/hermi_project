import React from 'react';
import HeroSection from '../components/HeroSection';
import FeaturedProfiles from '../components/FeaturedProfiles';
import ContentBlock from '../components/ContentBlock';

function Home() {
  return (
    <>
      <HeroSection/>
      <FeaturedProfiles/>
      <ContentBlock/>
    </>
  );
}

export default Home;