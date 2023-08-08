import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/all";

const ProgressBar = ({ triggerSelector }) => {
  const progressBarRef = useRef();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.to(progressBarRef.current, {
      value: 100,
      ease: "none",
      scrollTrigger: {
        trigger: triggerSelector,
        // markers: true,
        scrub: 1,
      },
    });
  }, [triggerSelector]);

  return (
    <progress
      ref={progressBarRef}
      max="100"
      value="0"
      className="w-full fixed top-0 h-[10px]  inset-0 origin-left z-[60] progress-bar"
      color="red"
    ></progress>
  );
};

export default ProgressBar;
