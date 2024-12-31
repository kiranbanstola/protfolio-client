import { useEffect, useState } from "react";
import MyButton from "../../../components/ui/MyButton";
// import HeroSectionBg from "./HeroSectionBg";
import HeroSectionObjects from "./HeroSectionObjects";

const HeroSection = () => {
  const [animationTriggered, setAnimationTriggered] = useState(false);

  useEffect(() => {
    // Trigger the animation on page load
    const timer = setTimeout(() => setAnimationTriggered(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const firstname = "Kiran";
  const lastname = "Banstola";
  const tagline = [
    { text: "Self-Taught Product Designer" },
    { text: "Learner" },
  ];

  // Utility to calculate animation delay
  const calculateDelay = (baseDelay, index, interval = 0.1) =>
    `${baseDelay + index * interval}s`;

  return (
    <section className="flex flex-col w-full h-screen z-[50] gap-8 relative">
      {/* <HeroSectionBg /> */}
      <HeroSectionObjects />
      <section className="flex flex-col max-w-[1160px] items-center justify-center m-auto z-50 gap-8">
        {/* Name Reveal Animation */}
        <div className="flex flex-col items-center gap-4">
          {/* Name Reveal */}
          <div className="display-one lg:text-[96px] leading-tight md:leading-none leading-normal text-neutral-700/80 text-center uppercase overflow-hidden">
            {/* First name and Last name in separate lines */}
            <div className="flex justify-center">
              {firstname.split("").map((char, charIdx) => (
                <span
                  key={`first-${charIdx}`}
                  className={`inline-block transform translate-y-full opacity-0 ${
                    animationTriggered ? "animate-reveal-bottom" : ""
                  }`}
                  style={{
                    animationDelay: calculateDelay(0, charIdx),
                  }}
                >
                  {char}
                </span>
              ))}
            </div>
            <div className="flex justify-center mt-4">
              {lastname.split("").map((char, charIdx) => (
                <span
                  key={`last-${charIdx}`}
                  className={`inline-block transform translate-y-full opacity-0 ${
                    animationTriggered ? "animate-reveal-bottom" : ""
                  }`}
                  style={{
                    animationDelay: calculateDelay(
                      firstname.length * 0.05,
                      charIdx
                    ),
                  }}
                >
                  {char}
                </span>
              ))}
            </div>
          </div>

          {/* Tagline Reveal (without hover effect) */}
          <div className="tagline flex flex-wrap text-neutral-900 text-center gap-4 relative overflow-hidden">
            {tagline.map((line, idx) => (
              <span
                key={`tagline-${idx}`}
                className={`relative block transform translate-y-full opacity-0 ${
                  animationTriggered ? "animate-reveal-bottom" : ""
                }`}
                style={{
                  animationDelay: calculateDelay(
                    (firstname.length + lastname.length) * 0.05,
                    idx,
                    0.05
                  ),
                }}
              >
                {line.text}
                {idx < tagline.length - 0.05 && " · "}
              </span>
            ))}
          </div>
        </div>

        {/* Button Reveal */}
        <a
          href="/contact"
          className="opacity-0 transform translate-y-full transition-all duration-500 ease-out"
          style={{
            animation: animationTriggered
              ? "revealBottom 1s ease-out forwards"
              : "",
            animationDelay: calculateDelay(
              (firstname.length + lastname.length) * 2 + tagline.length * 2,
              1
            ),
          }}
        >
          <button className="bg-base-white items-center relative body-one btn_glow_hover rounded-full scale-105 focus-within:scale-105 transition-all duration-300 cursor-default hover:cursor-pointer hover:rotate-3">
            <MyButton type="primarybutton">
              <span className="h-2 w-2 rounded-full bg-[#499557]"></span>
              Open to Work - Let's Talk
            </MyButton>
          </button>
        </a>
      </section>
    </section>
  );
};

export default HeroSection;
