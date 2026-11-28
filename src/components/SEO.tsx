// src/components/SEO.tsx
import React from 'react';
import { Helmet } from 'react-helmet-async';

const SITE_URL = "https://jimohib.github.io";

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  path?: string;
  type?: string;
}

// Defaults are the homepage tags, which are also written into index.html so they
// are visible without JavaScript. Keep the two in sync. The Person structured data
// lives only in index.html.
const SEO: React.FC<SEOProps> = ({
  title = "Ibrahim Jimoh - AI & Robotics",
  description = "AI Engineering graduate from Carnegie Mellon University and Research Associate specializing in Human-Robot Interaction, Machine Learning, and Culturally Sensitive Robotics. Explore my research and projects.",
  image = "/profile_pic.jpg",
  path = "/",
  type = "website"
}) => {
  const url = `${SITE_URL}${path}`;
  const imageUrl = `${SITE_URL}${image}`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={imageUrl} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@jhmohib" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
    </Helmet>
  );
};

export default SEO;
