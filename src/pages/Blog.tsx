import React from "react";
import SEO from '@/components/SEO';
import BlogPage from "@/components/BlogPage";

const Blog: React.FC = () => {
  return (
    <>
      <SEO title="Blog - Ibrahim Jimoh" description="Thoughts on AI research, robotics, and technology." path="/blog" />
      <BlogPage />
    </>
  );
};

export default Blog;
