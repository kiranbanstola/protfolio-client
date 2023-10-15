import React from "react";
import { PortableText } from "@portabletext/react";

const CustomPortableText = ({ value }) => {
  const components = {
    block: {
      normal: ({ children }) => {
        return <p className="tagline">{children}</p>;
      },
      sectionheading: ({ children }) => {
        return <h2 className="heading-one">{children}</h2>;
      },
    },
  };

  return <PortableText components={components} value={value} />;
};

export default CustomPortableText;
