// import React from "react";
// import { Helmet } from "react-helmet";

// const SEOComponent = ({ title, description, meta = [] }) => {
//   return (
//     <Helmet
//       title={title}
//       htmlAttributes={{ lang: "en" }}
//       meta={[
//         {
//           name: `description`,
//           content: description,
//         },
//       ]}
//     />
//   );
// };

// export default SEOComponent;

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
