import React from "react";
import { Helmet } from "react-helmet-async";

const SEOComponent = ({ page }) => {
  const seo = page || {};
  return (
    <Helmet>
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />

      {/* Open Graph */}
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta
        property="og:image"
        content="https://www.kiranbanstola.com/ogimage.png?v=2"
      />
      <meta property="og:url" content={seo.url} />
      <meta property="og:type" content="website" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta
        name="twitter:image"
        content="https://www.kiranbanstola.com/ogimage.png?v=2"
      />
      <meta name="twitter:site" content="@kiranbanstola" />
    </Helmet>
  );
};

export default SEOComponent;
