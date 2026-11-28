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
      <SEO />
      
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