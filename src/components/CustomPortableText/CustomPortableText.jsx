import React from "react";
import { PortableText } from "@portabletext/react";
import ImageBox from "./ImageBox";

const CustomPortableText = ({ value }) => {
  const components = {
    // Block Details
    block: {
      sectionheading: ({ children }) => {
        return <p className="sectionheading">{children}</p>;
      },
      sectionsubheading: ({ children }) => {
        return <p className="sectionsubheading">{children}</p>;
      },
      sectiontagline: ({ children }) => {
        return <p className="sectiontagline">{children}</p>;
      },
      sectionbody: ({ children }) => {
        return <p className="sectionbody">{children}</p>;
      },
      imagecaption: ({ children }) => {
        return <p className="imagecaption">{children}</p>;
      },
    },
    // Image Details
    types: {
      image: ({ value }) => {
        return (
          <div className="my-6 space-y-2">
            <ImageBox
              image={value}
              alt={value.alt}
              classesWrapper="relative  aspect-[16/9]"
            />
          </div>
        );
      },
    },
  };

  return <PortableText components={components} value={value} />;
};

export default CustomPortableText;
