import ContentReveal from "../../../components/revealGSAP/ContentReveal";
import ScrollTextReveal from "../../../components/revealGSAP/ScrollTextReveal";
import MyButton from "../../../components/ui/MyButton";
import { CaretRight } from "@phosphor-icons/react";

const IntroSection = () => {
  return (
    <section className="flex flex-col gap-4 md:pt-20 pb-40  h-screen items-center justify-center">
      <p className="variation items-baselinetext-[24px] text-center sm:text-[32px] md:text-[40px]  2xl:text-[56px]  leading-[180%]">
        <ScrollTextReveal>
          Kiran is a self-taught Product Designer who blends creativity &
          strategy to create memorable digital experience across diverse
          platforms & transforms ideas from 0 → 1 with precision.
        </ScrollTextReveal>
      </p>
      <ContentReveal>
        <div className="w-full flex flex-wrap md:flex-row mt-8 justify-center  gap-4 ">
          <MyButton
            type="primarybutton"
            text="More About Me"
            link="/about"
            icon={<CaretRight size={24} />}
          />
        </div>
      </ContentReveal>
    </section>
  );
};

export default IntroSection;
