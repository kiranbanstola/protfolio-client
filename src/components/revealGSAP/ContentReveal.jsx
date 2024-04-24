import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useEffect, useRef } from "react";

const ContentReveal = ({ children }) => {
  const contentContainerRef = useRef();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const container = contentContainerRef.current;

    Array.from(container.children).forEach((child, index) => {
      gsap.fromTo(
        child,
        {
          opacity: 0,
        },
        {
          opacity: 1,
          duration: 2,
          delay: index * 0.5, // delay for stagger effect
          scrollTrigger: {
            trigger: child,
            start: "top 90%",
            end: "top 70%",
            scrub: 3,
            toggleActions: "play play reverse reverse",
          },
        }
      );
    });
  }, []);

  return <section ref={contentContainerRef}>{children}</section>;
};

export default ContentReveal;
