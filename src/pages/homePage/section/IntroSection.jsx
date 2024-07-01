import ContentReveal from "../../../components/revealGSAP/ContentReveal";
import ScrollTextReveal from "../../../components/revealGSAP/ScrollTextReveal";
import ButtonWithHoverEffect from "../../../components/ui/ButtonWithHoverEffect/ButtonWithHoverEffect";

const IntroSection = () => {
  return (
    <section className="flex flex-col gap-4 md:pt-20 pb-40 ">
      <p className="variation items-baseline text-[18px] text-center sm:text-[32px] md:text-[40px] leading-[180%]">
        <ScrollTextReveal>
          Kiran is a Product Designer from Pokhara, Nepal. He specializes in
          problem-solving through intuitive Interface Design and Prototyping,
          creating seamless User Experiences across different platform Web,
          Mobile, and Tablet, and transforming ideas from 0 → 1 with innovation.
        </ScrollTextReveal>
      </p>
      <ContentReveal>
        <div className="w-full flex flex-wrap md:flex-row mt-8 justify-center  gap-2 ">
          <ButtonWithHoverEffect text="About Me" link="/about" />
          <ButtonWithHoverEffect
            text="Resume"
            link="https://drive.google.com/file/d/1tQSOC2EpEo3VrcdCEvt25tSOK_O6iG5E/view?usp=sharing"
          />
          <ButtonWithHoverEffect
            text="Mail"
            link="mailto:hi@kiranbanstola.com"
          />
          <ButtonWithHoverEffect text="Contact" link="/contact" />
        </div>
      </ContentReveal>
    </section>
  );
};

export default IntroSection;
