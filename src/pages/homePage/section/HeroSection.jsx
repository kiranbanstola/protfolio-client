import { useEffect, useState } from "react";
import MyButton from "../../../components/ui/MyButton";
import { Drawer } from "vaul";

// import HeroSectionBg from "./HeroSectionBg";
import HeroSectionObjects from "./HeroSectionObjects";
import ContactSection from "../../contactPage/ContactSection";

const HeroSection = () => {
  const [animationTriggered, setAnimationTriggered] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Trigger the animation on page load
    const timer = setTimeout(() => setAnimationTriggered(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const firstname = "Kiran";
  const lastname = "Banstola";
  const tagline = [{ text: "Self-Taught Designer" }, { text: "Learner" }];

  // Utility to calculate animation delay
  const calculateDelay = (baseDelay, index, interval = 0.1) =>
    `${baseDelay + index * interval}s`;

  return (
    <section className="flex flex-col w-full h-screen z-40 gap-8 relative">
      {/* <HeroSectionBg /> */}
      <HeroSectionObjects />
      <section className="flex flex-col max-w-[1440px] items-center justify-center m-auto z-40 gap-8">
        {/* Name Reveal Animation */}
        <div className="flex flex-col items-center gap-4">
          {/* Name Reveal */}
          <div className="display-one 2xl:text-[160px] lg:text-[120px] leading-tight md:leading-none  text-neutral-700/80 text-center uppercase overflow-hidden">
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
                {line.text} {idx < tagline.length - 1 && " · "}
              </span>
            ))}
          </div>
        </div>

        {/* Button Reveal */}

        <Drawer.Root
          open={open}
          onOpenChange={setOpen}
          repositionInputs={false}
        >
          <Drawer.Trigger asChild className="hover:cursor-pointer ">
            <span
              href="/contact"
              className="opacity-0 transform translate-y-full transition-all duration-500 ease-out"
              style={{
                animation: animationTriggered
                  ? "revealBottom 1s ease-out forwards"
                  : "",
                animationDelay: calculateDelay(
                  (firstname.length + lastname.length) * 4 + tagline.length * 4,
                  2
                ),
              }}
            >
              <button className="bg-base-white items-center relative body-one btn_glow_hover rounded-full scale-105 focus-within:scale-105 transition-all duration-300 cursor-default hover:cursor-pointer hover:rotate-3">
                <MyButton type="primarybutton">
                  <span className="h-2 w-2 rounded-full bg-[#499557]"></span>
                  Open to Work - Let's Talk
                </MyButton>
              </button>
            </span>
          </Drawer.Trigger>
          <Drawer.Portal>
            <Drawer.Overlay className="fixed inset-0 bg-black/40 z-[80]" />
            <Drawer.Content className="fixed inset-x-4 bottom-4 mx-auto  h-fit z-[100]  ">
              <ContactSection />
            </Drawer.Content>
          </Drawer.Portal>
        </Drawer.Root>
      </section>
    </section>
  );
};

export default HeroSection;
