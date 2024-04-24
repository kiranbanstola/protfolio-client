import React, { useEffect, useRef } from "react";
import SplitType from "split-type";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/all";

const ScrollTextReveal = ({ children, start = "top 80%", end = "top 20%" }) => {
  const revealTypeRef = useRef();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const text = new SplitType(revealTypeRef.current, {
      types: "words",
    });

    gsap.to(text.words, {
      color: "#1b1b1b",
      duration: 2,
      stagger: 0.15,

      scrollTrigger: {
        trigger: revealTypeRef.current,
        start: start,
        end: end,
        scrub: 3,
        // markers: true,
        toggleActions: "play play reverse reverse",
      },
    });
  }, [start, end]);

  return (
    <div className="text-charcoal_grey-50 w-full" ref={revealTypeRef}>
      {children}
    </div>
  );
};

export default ScrollTextReveal;
