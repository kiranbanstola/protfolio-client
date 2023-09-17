import React, { useEffect, useRef } from "react";
import SplitType from "split-type";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/all";

const ScrollTextReveal = ({ children, start = "top 80%", end = "top 20%" }) => {
  const revealTypeRef = useRef();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const text = new SplitType(revealTypeRef.current, { types: "chars" });

    gsap.to(text.chars, {
      color: "#343740",
      duration: 2,
      stagger: 0.1,

      scrollTrigger: {
        trigger: revealTypeRef.current,
        start: start, // Use the provided start prop
        end: end, // Use the provided end prop
        scrub: 2,
        markers: true,
        toggleActions: "play play reverse reverse",
      },
    });
  }, [start, end]); // Add start and end to the dependency array

  return (
    <div className="text-content-tertiary" ref={revealTypeRef}>
      {children}
    </div>
  );
};

export default ScrollTextReveal;
