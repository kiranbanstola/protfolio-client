import React, { useEffect, useState } from "react";
import Image from "../../../assets/image/heroSection/imagehero.webp";
// import Image1 from "../../../assets/image/heroSection/image1.png";

const HeroSectionObjects = ({ alt }) => {
  const [scrollPosition, setScrollPosition] = useState(0); // Initial scroll position

  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const ImageTop = {
    transform: `perspective(1200px) translateX(0px) translateY(-${
      scrollPosition * 1
    }px) scale(1) rotate(0deg) rotateX(0deg) rotateY(0deg) translateZ(0px)`,
    zIndex: 8,
  };

  // const ImageLeft = {
  //   transform: `perspective(1200px) translateX(-${
  //     scrollPosition * 1
  //   }px) translateY(0px) scale(1) rotate(0deg) rotateX(0deg) rotateY(0deg) translateZ(0px)`,
  //   zIndex: 8,
  // };

  return (
    <div className="absolute w-full h-full flex items-center justify-center">
      <img
        src={Image}
        className="  h-80 sm:h-[420px] md:h-[580px] lg:h-[640px] drop-shadow-2xl opacity-40 "
        style={ImageTop}
        alt="Portfolio Hero Section"
      />
    </div>
  );
};

export default HeroSectionObjects;
