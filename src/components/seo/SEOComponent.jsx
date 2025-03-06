// import React from "react";
// import { Helmet } from "react-helmet-async";

// const SEOComponent = ({ page }) => {
//   const seo = page || {};
//   return (
//     <Helmet>
//       <title>{seo.title}</title>
//       <meta name="description" content={seo.description} />
//     </Helmet>
//   );
// };

// export default SEOComponent;

import React from "react";
import { Helmet } from "react-helmet-async";

const SEOComponent = ({ title, description, meta = [] }) => {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />

      {meta.map((item, index) => (
        <meta key={index} {...item} />
      ))}
    </Helmet>
  );
};

export default SEOComponent;
