import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/all";

const ImageScroll = ({ imagesLeft, imagesRight, name }) => {
  const imageContainerRef = useRef();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = imageContainerRef.current;
    const imagesArrayLeft = Array.from(container.querySelectorAll(".left img"));
    const imagesArrayRight = Array.from(
      container.querySelectorAll(".right img")
    );

    gsap.to(imagesArrayLeft, {
      ease: "none",
      x: () => -(container.scrollWidth - window.innerWidth),
      scrollTrigger: {
        trigger: container,
        start: "top-=500px center",
        end: "bottom+=500px center",
        scrub: 10,
        invalidateOnRefresh: true,
        // markers: true,
      },
    });

    gsap.to(imagesArrayRight, {
      ease: "none",
      x: () => container.scrollWidth - window.innerWidth,
      scrollTrigger: {
        trigger: container,
        start: "top-=500px center",

        end: "bottom+=500px center",
        scrub: 10,
        invalidateOnRefresh: true,
        // markers: true,
      },
    });
  }, [imagesLeft, imagesRight]);

  return (
    <div
      className="img-carousel my-[120px] flex flex-col gap-[48px]  overflow-x-hidden  "
      ref={imageContainerRef}
    >
      <div className="left flex flex-row justify-center gap-[48px]">
        {imagesLeft.map((image, index) => (
          <img
            src={image}
            alt={name}
            key={index}
            className="lg:w-[460px] md:w-[380px] sm:w-[300px] w-[240px] "
          />
        ))}
      </div>
      <div className="right flex flex-row justify-center gap-[48px]">
        {imagesRight.map((image, index) => (
          <img
            src={image}
            alt={name}
            key={index}
            className="lg:w-[460px] md:w-[380px] sm:w-[300px] w-[240px] "
          />
        ))}
      </div>
    </div>
  );
};

export default ImageScroll;
