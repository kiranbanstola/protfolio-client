import React from "react";
import MyButton from "../../../components/ui/MyButton";
import { ArrowUpRight } from "@phosphor-icons/react";
import { useNavigate } from "react-router-dom";
import ContentReveal from "../../../components/revealGSAP/ContentReveal";
import ScrollTextReveal from "../../../components/revealGSAP/ScrollTextReveal";

const IntroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="flex flex-col gap-[16px] md:pt-[80px] pb-[180px] ">
      <p className="body-two uppercase tracking-widest">INRODUCTION</p>
      <hr />
      <p className="variation text-[18px] sm:text-[32px] md:text-[48px] leading-[180%]">
        <ScrollTextReveal>
          A Designer specializing in Interface design, Design System and
          Prototyping with experience designing for web, mobile and tablet.
          Currently designing the Interfaces for Human at Yeti Labs.
        </ScrollTextReveal>
      </p>
      <ContentReveal>
        <div className="w-full flex flex-wrap md:flex-row mt-[32px]  gap-[16px] ">
          <MyButton
            type="secondarybutton"
            className="h-fit w-fit flex flex-row gap-[12px]  items-center "
            onClick={() => navigate("/about")}
          >
            About Me
            <ArrowUpRight size={24} />
          </MyButton>

          <MyButton
            type="secondarybutton"
            className="h-fit w-fit flex flex-row gap-[12px] items-center "
            onClick={() =>
              window.open(
                "https://drive.google.com/file/d/1tQSOC2EpEo3VrcdCEvt25tSOK_O6iG5E/view?usp=sharing",
                "_blank"
              )
            }
          >
            Resume
            <ArrowUpRight size={24} />
          </MyButton>

          <MyButton
            type="secondarybutton"
            className="h-fit w-fit flex flex-row gap-[12px] items-center "
            onClick={() => (window.location = "mailto:hi@kiranbanstola.com")}
          >
            Email
            <ArrowUpRight size={24} />
          </MyButton>

          <MyButton
            type="secondarybutton"
            className="h-fit w-fit flex flex-row gap-[12px] items-center "
            onClick={() => navigate("/contact")}
          >
            Contact
            <ArrowUpRight size={24} />
          </MyButton>
        </div>
      </ContentReveal>
    </section>
  );
};

export default IntroSection;
