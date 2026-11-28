// src/pages/Index.tsx
import React from 'react';
import SEO from '@/components/SEO';
import MinimalistNavbar from '@/components/MinimalistNavbar';
import MinimalistHero from '@/components/MinimalistHero';
import MinimalistAbout from '@/components/MinimalistAbout';
import MinimalistExperience from '@/components/MinimalistExperience';
import MinimalistProjects from '@/components/MinimalistProjects';
import MinimalistPublications from '@/components/MinimalistPublications';
import MinimalistAwards from '@/components/MinimalistAwards';
import MinimalistBlog from '@/components/MinimalistBlog';
import MinimalistFooter from '@/components/MinimalistFooter';

const Index = () => {
  return (
    <>
      {/* SEO Meta Tags */}
      <SEO 
        title="Ibrahim Jimoh - AI & Robotics"
        description="AI Engineering graduate from Carnegie Mellon University and Research Associate specializing in Human-Robot Interaction, Machine Learning, and Culturally Sensitive Robotics. Explore my research and projects."
        keywords="Ibrahim Jimoh, AI Engineer, Robotics, Carnegie Mellon University, Machine Learning, Human-Robot Interaction, Deep Learning, Computer Vision, Research"
        url="https://jimohib.github.io"
      />
      
      <div className="min-h-screen flex flex-col">
        <MinimalistNavbar />
        
        <main>
          <MinimalistHero />
          <MinimalistAbout />

          <MinimalistExperience />
          <MinimalistProjects />
          <MinimalistPublications />
          <MinimalistAwards />
          <MinimalistBlog />
        </main>
        <MinimalistFooter />
      </div>
    </>
  );
};

export default Index;