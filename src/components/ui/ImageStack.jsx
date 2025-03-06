import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ImageCardStack = ({ images }) => {
  const stackRef = useRef(null);

  useEffect(() => {
    const element = stackRef.current;

    // Scroll animation for card stack
    gsap.fromTo(
      ".card",
      { scale: 0 },
      {
        scale: 1,
        stagger: 0.06,
        ease: "elastic.out(0.8, 0.6)",
        duration: 1,
        scrollTrigger: {
          trigger: element,
          start: "top 100%",
          end: "top 65%",
          scrub: true,
          toggleActions: "play reverse play reverse",
        },
      }
    );

    // Hover animation for cards
    const cards = gsap.utils.toArray(".card");
    cards.forEach((card) => {
      card.addEventListener("mouseenter", () =>
        gsap.to(card, {
          scale: 1.1,
          boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.2)",
          duration: 0.3,
          ease: "power3.out",
        })
      );

      card.addEventListener("mouseleave", () =>
        gsap.to(card, {
          scale: 1,
          boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.1)",
          duration: 0.3,
          ease: "power3.in",
        })
      );
    });

    // Cleanup event listeners on unmount
    return () => {
      cards.forEach((card) => {
        card.removeEventListener("mouseenter", () => {});
        card.removeEventListener("mouseleave", () => {});
      });
    };
  }, []);

  // Predefined transforms for each card position
  const positions = [
    "rotate-[10deg] md:translate-x-[-320px] translate-y-[-480px] translate-x-[-100px]",
    "rotate-[-5deg] md:translate-x-[-320px] translate-y-[0px] translate-x-[-100px]",
    "rotate-[-3deg] md:translate-x-[0px] translate-y-[-480px] translate-x-0",
    "rotate-[10deg] md:translate-x-[0px] translate-y-[0px] translate-x-0",
    "rotate-[10deg] md:translate-x-[320px] translate-y-[-480px] translate-x-[100px]",
    "rotate-[-3deg] md:translate-x-[320px] translate-y-[0px] translate-x-[100px]",
  ];

  return (
    <div
      ref={stackRef}
      className="w-full h-fit flex flex-col sm:flex-row justify-center items-center relative"
    >
      {images.map((src, index) => (
        <div
          key={index}
          className={`card max-w-40 md:max-w-80 aspect-square border-8 border-white rounded-[40px] shadow-lg overflow-hidden hover:z-50 absolute ${positions[index]}`}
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
