import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const ImageCardStack = ({ images }) => {
  const stackRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false); // Track visibility state

  useEffect(() => {
    const element = stackRef.current;

    const playAnimation = () => {
      gsap.to(".card", {
        scale: 1,
        stagger: 0.06,
        ease: "elastic.out(0.8, 0.6)",
        duration: 1,
      });
    };

    const reverseAnimation = () => {
      gsap.to(".card", {
        scale: 0,
        stagger: 0.06,
        ease: "power2.in",
        duration: 0.5,
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        const currentlyVisible = entry.isIntersecting;

        // Only trigger animations if visibility changes
        if (currentlyVisible && !isVisible) {
          setIsVisible(true);
          playAnimation();
        } else if (!currentlyVisible && isVisible) {
          setIsVisible(false);
          reverseAnimation();
        }
      },
      { threshold: 0.7 } // Trigger when 80% of the element is visible
    );

    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, [isVisible]); // Dependency on visibility state

  return (
    <div
      ref={stackRef}
      className=" w-full h-80 flex justify-center items-center"
    >
      {images.map((src, index) => (
        <div
          key={index}
          className={`card absolute w-64 aspect-square border-8 border-white rounded-3xl shadow-lg overflow-hidden ${
            index === 0
              ? "rotate-[10deg] -translate-x-[360px]"
              : index === 1
              ? "rotate-[-5deg] -translate-x-[130px]"
              : index === 2
              ? "rotate-[-3deg] translate-x-[130px]"
              : // : index === 3
                "rotate-[10deg] translate-x-[360px]"
            // : "rotate-[2deg] translate-x-[420px]"
          }`}
        >
          <img
            src={src}
            alt={`Card ${index + 1}`}
            className="w-full h-full object-cover"
          />
        </div>
      ))}
    </div>
  );
};

export default ImageCardStack;
