import React from "react";
import { Helmet } from "react-helmet-async";

const SEOComponent = ({ title, description, meta = [] }) => {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta
        property="og:image"
        content="https://www.kiranbanstola.com/ogimage.png"
      />
      <meta property="og:url" content="https://www.kiranbanstola.com" />
      <meta property="og:type" content="website" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta
        name="twitter:image"
        content="https://www.kiranbanstola.com/ogimage.png"
      />
      <meta name="twitter:site" content="@kiranbanstola" />

      {meta.map((item, index) => (
        <meta key={index} {...item} />
      ))}
    </Helmet>
  );
};

export default SEOComponent;
