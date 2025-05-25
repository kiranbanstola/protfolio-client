import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionTitle from "../../../components/ui/SectionTitle";
import image1 from "../../../assets/image/explore/image1.png";
import image3 from "../../../assets/image/explore/image3.png";
import image4 from "../../../assets/image/explore/image4.png";
import image5 from "../../../assets/image/explore/image5.png";
import image6 from "../../../assets/image/explore/image6.jpg";
import image7 from "../../../assets/image/explore/image7.jpg";

gsap.registerPlugin(ScrollTrigger);

const ExploreSection = () => {
  const images = [image1, image3, image4, image5, image6, image7];
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const cardsRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const cards = gsap.utils.toArray(".card");

    if (!section || !title || cards.length === 0) return;

    // Set initial state - all cards stacked on top of title
    gsap.set(cards, {
      xPercent: 0,
      yPercent: -60, // Place cards over the title
      scale: 1.2,
      opacity: 0.9,
      rotation: 0,
      transformOrigin: "center center",
    });

    // Hide title initially
    gsap.set(title, { opacity: 0, zIndex: 0 });

    // Create a timeline for better control
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 70%",
        end: "top 40%",
        scrub: 1,
        // markers: true, // Enable for debugging
      },
    });

    // Final positions for each card
    const finalPositions = [
      { x: -320, y: -480, rotation: 10 },
      { x: -320, y: 0, rotation: -5 },
      { x: 0, y: -480, rotation: -3 },
      { x: 0, y: 0, rotation: 10 },
      { x: 320, y: -480, rotation: 10 },
      { x: 320, y: 0, rotation: -3 },
    ];

    // For mobile, adjust X positions
    if (window.innerWidth < 768) {
      finalPositions.forEach((pos) => {
        pos.x = pos.x / 3;
      });
    }

    // Animate cards to their final positions
    cards.forEach((card, i) => {
      tl.to(
        card,
        {
          x: finalPositions[i].x,
          y: finalPositions[i].y,
          rotation: finalPositions[i].rotation,
          scale: 1,
          opacity: 1,
          duration: 4,
          ease: "power2.out",
        },
        0
      ); // All animations start at the same time
    });

    // Reveal title
    tl.to(
      title,
      {
        opacity: 1,
        duration: 5,
        ease: "power2.inOut",
      },
      0.3
    ); // Start slightly after cards begin moving

    // Hover animations
    cards.forEach((card) => {
      card.addEventListener("mouseenter", () => {
        gsap.to(card, {
          scale: 1.1,
          boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.2)",
          zIndex: 50,
          duration: 0.3,
        });
      });

      card.addEventListener("mouseleave", () => {
        gsap.to(card, {
          scale: 1,
          boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.1)",
          zIndex: 0,
          duration: 0.3,
        });
      });
    });

    // Cleanup
    return () => {
      cards.forEach((card) => {
        card.removeEventListener("mouseenter", () => {});
        card.removeEventListener("mouseleave", () => {});
      });
      if (tl.scrollTrigger) {
        tl.scrollTrigger.kill();
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="flex flex-col items-center justify-center mt-80 gap-40 relative min-h-[1000px]"
    >
      <div ref={titleRef} className="z-10 ">
        <SectionTitle title="There's more to life than just Design." />
      </div>

      <div
        ref={cardsRef}
        className="w-full h-[400px] flex justify-center items-center relative"
      >
        {images.map((src, index) => (
          <div
            key={index}
            className="card max-w-40 md:max-w-80 aspect-square border-8 border-white rounded-[40px] shadow-lg overflow-hidden absolute"
          >
            <img
              src={src}
              alt={`Card ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default ExploreSection;
