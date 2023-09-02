import React, { useEffect } from "react";
import { gsap } from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

gsap.registerPlugin(DrawSVGPlugin, MotionPathPlugin);

const AnimatedSvg = () => {
  useEffect(() => {
    console.clear();

    gsap.defaults({ ease: "none" });

    const main = gsap.timeline({});
    main.from(".theLine", { drawSVG: 0 }, 0);
  }, []);

  return (
    <div className="flex justify-center items-center h-screen">
      <svg
        id="svg"
        xmlns="http://www.w3.org/2000/svg"
        className="max-w-600 overflow-visible mt-60vh"
      >
        <path
          className="theLine"
          d="M -5,0
             Q 450 230 300 450
             T 130 750
             Q 100 850 300 1000
             T 150 1200"
          fill="none"
          stroke="black"
          strokeWidth="10px"
        />
      </svg>
    </div>
  );
};

export default AnimatedSvg;
