import React from "react";
import { PortableText } from "@portabletext/react";
import ImageBox from "./ImageBox";

const CustomPortableText = ({ value }) => {
  const components = {
    // Block Details
    block: {
      sectiontitle: ({ children }) => {
        return <span className="sectiontitle">{children}</span>;
      },
      sectionheading: ({ children }) => {
        return <span className="sectionheading">{children}</span>;
      },
      sectionsubheading: ({ children }) => {
        return <span className="sectionsubheading">{children}</span>;
      },
      sectiontagline: ({ children }) => {
        return <span className="sectiontagline">{children}</span>;
      },
      sectionbody: ({ children }) => {
        return <span className="sectionbody">{children}</span>;
      },
      texthighlight: ({ children }) => {
        return <span className="texthighlight">{children}</span>;
      },
      imagecaption: ({ children }) => {
        return <span className="imagecaption">{children}</span>;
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
