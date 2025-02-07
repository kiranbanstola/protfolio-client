import React from "react";
import { Helmet } from "react-helmet-async";

const SEOComponent = ({ page, url, image }) => {
  const siteUrl = "https://www.kiranbanstola.com"; // Your website URL
  const ogImageUrl = image || `${siteUrl}/ogimage.png?v=3`; // Default OG image
  const seo = page || {};
  return (
    <Helmet>
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />

      {/* Open Graph */}
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:image" content={ogImageUrl} />
      <meta property="og:url" content={url || siteUrl} />
      <meta property="og:type" content="website" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={ogImageUrl} />
      <meta name="twitter:site" content="@kiranbanstola" />
    </Helmet>
  );
};

export default SEOComponent;

// import React from "react";
// import { Helmet } from "react-helmet-async";

// const SEOComponent = ({ title, description, url, image, meta = [] }) => {
//   const siteUrl = "https://www.kiranbanstola.com"; // Your website URL
//   const ogImageUrl = image || `${siteUrl}/ogimage.png?v=3`; // Default OG image

//   return (
//     <Helmet>
//       {/* Page Title */}
//       <title>{title}</title>

//       {/* Meta Description (Important for SEO) */}
//       <meta name="description" content={description} />

//       {/* Open Graph (Facebook, LinkedIn, etc.) */}
//       <meta property="og:title" content={title} />
//       <meta property="og:description" content={description} />
//       <meta property="og:image" content={ogImageUrl} />
//       <meta property="og:url" content={url || siteUrl} />
//       <meta property="og:type" content="website" />

//       {/* Twitter Meta Tags */}
//       <meta name="twitter:card" content="summary_large_image" />
//       <meta name="twitter:title" content={title} />
//       <meta name="twitter:description" content={description} />
//       <meta name="twitter:image" content={ogImageUrl} />
//       <meta name="twitter:site" content="@kiranbanstola" />

//       {/* Additional Custom Meta Tags */}
//       {meta.map((item, index) => (
//         <meta key={index} {...item} />
//       ))}
//     </Helmet>
//   );
// };

// export default SEOComponent;
