import React from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";

const SEOComponent = ({ title, description, meta = [] }) => {
  return (
    <HelmetProvider>
      <Helmet
        title={title}
        htmlAttributes={{ lang: "en" }}
        meta={[
          {
            name: `description`,
            content: description,
          },
          {
            name: "og:image",
            content: "https://www.kiranbanstola.com/ogimage.png",
          },
          {
            name: "twitter:image",
            content: "https://www.kiranbanstola.com/ogimage.png",
          },
          ...meta,
        ]}
      />
    </HelmetProvider>
  );
};

export default SEOComponent;
