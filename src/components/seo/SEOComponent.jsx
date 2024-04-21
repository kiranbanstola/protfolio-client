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
          ...meta,
        ]}
      />
    </HelmetProvider>
  );
};

export default SEOComponent;
