import ContentReveal from "../../../components/revealGSAP/ContentReveal";
import ScrollTextReveal from "../../../components/revealGSAP/ScrollTextReveal";
import MyButton from "../../../components/ui/MyButton";
import { Chats, FilePdf } from "@phosphor-icons/react";

const IntroSection = () => {
  return (
    <section className="flex flex-col gap-4 md:pt-20 pb-40 ">
      <p className="variation items-baseline text-[24px] text-center sm:text-[32px] md:text-[40px] leading-[180%]">
        <ScrollTextReveal>
          Kiran is a Product Designer from Pokhara, Nepal specializes in
          problem-solving through intuitive Interface Design and Prototyping,
          creating seamless User Experiences across different platform Web,
          Mobile, and Tablet, and transforming ideas from 0 → 1 with innovation.
        </ScrollTextReveal>
      </p>
      <ContentReveal>
        <div className="w-full flex flex-wrap md:flex-row mt-8 justify-center  gap-4 ">
          <MyButton
            type="secondarybutton"
            text="Look Resume"
            link="https://drive.google.com/file/d/1gl8U04fCfqpWICN4OPQug2PO-X4FsuI4/view?usp=sharing"
            icon={<FilePdf size={24} />}
          />
          <MyButton
            type="primarybutton"
            text="Get in Touch"
            link="/contact"
            icon={<Chats size={24} />}
          />
        </div>
      </ContentReveal>
    </section>
  );
};

export default IntroSection;
