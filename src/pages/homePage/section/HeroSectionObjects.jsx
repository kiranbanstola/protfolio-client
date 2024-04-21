import React, { useEffect, useState } from "react";
import Image from "../../../assets/image/heroSection/imagehero.png";
// import Image1 from "../../../assets/image/heroSection/image1.png";

const HeroSectionObjects = ({ alt }) => {
  const [scrollPosition, setScrollPosition] = useState(0); // Initial scroll position

  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);

    // Cleanup function to remove event listener on unmount
    return () => window.removeEventListener("scroll", handleScroll);
  }, []); // Empty dependency array ensures the effect runs only once

  const ImageTop = {
    transform: `perspective(1200px) translateX(0px) translateY(-${
      scrollPosition * 1 // Adjust multiplier as needed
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
        className="  h-[320px] sm:h-[420px] md:h-[560px] lg:h-[840px] drop-shadow-2xl opacity-30 "
        style={ImageTop}
        alt={alt}
      />
      {/* <section className=" absolute top-[240px] left-0 z-10 ">
        <img src={Image1} className="   " style={ImageLeft} alt={alt} />
      </section> */}
    </div>
  );
};

export default HeroSectionObjects;
