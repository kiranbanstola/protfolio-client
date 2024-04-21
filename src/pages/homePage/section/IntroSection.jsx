import React from "react";
import ScrollTextReveal from "../../../components/ui/ScrollTextReveal";

const IntroSection = () => {
  return (
    <section className="flex flex-col gap-[16px] pt-[80px] pb-[180px] ">
      <p className="body-two uppercase tracking-widest">INRODUCTION</p>
      <hr />
      <p className="variation text-[18px] sm:text-[32px] md:text-[48px] leading-[180%]">
        <ScrollTextReveal>
          A Designer specializing in Interface design, Design System and
          Prototyping with experience designing for web, mobile and tablet.
          Currently designing the Interfaces for Human at Yeti Labs.
        </ScrollTextReveal>
      </p>
    </section>
  );
};

export default IntroSection;
