// import React, { useEffect, useState } from "react";
// import Image from "../../../assets/image/heroSection/imagehero.webp";

// const HeroSectionObjects = ({ alt }) => {
//   const [scrollPosition, setScrollPosition] = useState(0); // Initial scroll position

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrollPosition(window.scrollY);
//     };

//     window.addEventListener("scroll", handleScroll);

//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const ImageTop = {
//     transform: `perspective(1200px) translateX(0px) translateY(-${
//       scrollPosition * 1
//     }px) scale(1) rotate(0deg) rotateX(0deg) rotateY(0deg) translateZ(0px)`,
//     zIndex: 8,
//   };

//   return (
//     <div className="absolute w-full h-full flex items-center justify-center">
//       <img
//         src={Image}
//         className="  h-80 sm:h-[420px] md:h-[580px] lg:h-[640px] drop-shadow-2xl opacity-25 "
//         style={ImageTop}
//         alt="Portfolio Hero Section"
//       />
//     </div>
//   );
// };

// export default HeroSectionObjects;

import React, { useEffect, useState } from "react";
import Image from "../../../assets/image/heroSection/imagehero.webp";

const HeroSectionObjects = ({ alt }) => {
  const [animationTriggered, setAnimationTriggered] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0); // Initial scroll position

  useEffect(() => {
    // Trigger animation on initial load
    const timer = setTimeout(() => setAnimationTriggered(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Handle scroll position update
    const handleScroll = () => {
      setScrollPosition(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Dynamic transform effect for the image based on scroll
  const ImageTop = {
    transform: `perspective(1200px) translateY(-${scrollPosition * 0.5}px)`,
    zIndex: 8,
  };

  return (
    <div className="absolute w-full h-full flex items-center justify-center">
      {/* Mask Container */}
      <div
        className={`relative w-full h-full overflow-hidden flex items-center justify-center`}
      >
        {/* Left Mask */}
        <div
          className={`absolute top-0 left-0 w-1/2 h-full bg-[#fefaf9] z-40 ${
            animationTriggered ? "animate-slide-left" : ""
          }`}
        ></div>

        {/* Right Mask */}
        <div
          className={`absolute top-0 right-0 w-1/2 h-full bg-[#fefaf9] z-40 ${
            animationTriggered ? "animate-slide-right" : ""
          }`}
        ></div>

        {/* Image */}
        <img
          src={Image}
          className="h-80 sm:h-[400px] md:h-[560px] lg:h-[620px] xl:h-[720px]  drop-shadow-2xl opacity-25"
          style={ImageTop} // Scroll effect applied here
          alt={alt || "Portfolio Hero Section"}
        />
      </div>
    </div>
  );
};

export default HeroSectionObjects;
