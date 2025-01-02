import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ImageCardStack = ({ images }) => {
  const stackRef = useRef(null);

  useEffect(() => {
    const element = stackRef.current;

    if (element) {
      // Define GSAP animation with ScrollTrigger
      gsap.fromTo(
        ".card",
        { scale: 0 }, // Initial state
        {
          scale: 1, // Final state
          stagger: 0.06,
          ease: "elastic.out(0.8, 0.6)",
          duration: 1,
          scrollTrigger: {
            trigger: element,
            // markers: true,
            start: "top 95%", // Start animation when top of the element reaches 95% of the viewport
            end: "top 75%", // Reverse animation when top reaches 75% of the viewport
            scrub: true, // Smooth scrolling effect
            toggleActions: "play reverse play reverse", // Play on scroll down, reverse on scroll up
          },
        }
      );
    }
  }, []);

  return (
    <div
      ref={stackRef}
      className="w-full h-fit flex flex-col sm:flex-row justify-center items-center relative"
    >
      {images.map((src, index) => (
        <div
          key={index}
          className={`card max-w-40 md:max-w-80 aspect-square border-8 border-white rounded-3xl shadow-lg overflow-hidden hover:z-50 
            ${
              index === 0
                ? "absolute rotate-[10deg] md:translate-x-[-320px] translate-y-[-480px] translate-x-[-100px] "
                : index === 1
                ? "absolute rotate-[-5deg] md:translate-x-[-320px] translate-y-[0px]   translate-x-[-100px] "
                : index === 2
                ? "absolute rotate-[-3deg] md:translate-x-[0px] translate-y-[-480px]  translate-x-0  "
                : index === 3
                ? "absolute rotate-[10deg] md:translate-x-[0px] translate-y-[0px] translate-x-0  "
                : index === 4
                ? "absolute rotate-[10deg] md:translate-x-[320px] translate-y-[-480px] translate-x-[100px]  "
                : "absolute rotate-[-3deg] md:translate-x-[320px] translate-y-[0px] translate-x-[100px]  "
            }`}
          onMouseEnter={(e) => {
            gsap.to(e.currentTarget, {
              scale: 1.1, // Scale up on hover
              boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.2)", // Add shadow
              duration: 0.3,
              ease: "power3.out",
            });
          }}
          onMouseLeave={(e) => {
            gsap.to(e.currentTarget, {
              scale: 1, // Reset scale on hover out
              boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.1)", // Reset shadow
              duration: 0.3,
              ease: "power3.in",
            });
          }}
        >
          <img
            src={src}
            alt={`Card ${index + 1}`}
            className="w-full h-full object-cover  "
          />
        </div>
      ))}
    </div>
  );
};

export default ImageCardStack;
