import wrap1 from "../../assets/svg/imessage/wrap1.svg";
import React, { useState } from "react";

import linkedin from "../../assets/image/footer/linkedin.png";
import figma from "../../assets/image/footer/figma.png";
import layers from "../../assets/image/footer/layers.png";
import x from "../../assets/image/footer/x.png";
import PageView from "../pageView/PageView";
import MyButton from "../ui/MyButton";
import { CheckCircle, Copy } from "@phosphor-icons/react";
import BlurredCanvasBackground from "../BlurredCanvasBackground";

const followLinks = [
  {
    id: "linkedin",
    image: linkedin,
    link: "https://www.linkedin.com/in/kiranbanstola",
  },
  {
    id: "figma",
    image: figma,
    link: "https://www.figma.com/@kiranbanstola",
  },

  {
    id: "x",
    image: x,
    link: "https://twitter.com/kiranbanstola",
  },
  {
    id: "layers",
    image: layers,
    link: "https://layers.to/kiranbanstola",
  },
];

const Footer = () => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    const textToCopy = "hi@kiranbanstola.com";
    navigator.clipboard.writeText(textToCopy).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 800); // Reset state after 2 seconds
    });
  };

  return (
    <section className="flex flex-col-reverse md:flex-row max-w-screen relative items-center md:justify-between gap-8  overflow-clip rounded-[32px] p-8 my-32 md:mb-24 py-32 px-24 m-4">
      <span className="absolute top-0 left-0 right-0 bottom-0 -z-10">
        <BlurredCanvasBackground />
      </span>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div
            onClick={() => (window.location = "mailto:hi@kiranbanstola.com")}
            className="flex flex-col gap-8"
          >
            <div className="bubblewrapper2 md:w-fit w-full rounded-[32px] relative cursor-pointer">
              <p className="tagline md:w-fit w-full text-center">
                hi@kiranbanstola.com
              </p>
              <img
                src={wrap1}
                className="h-8 absolute -right-2 bottom-0"
                alt=""
              />
            </div>
          </div>
          <MyButton
            type="secondarybutton"
            onClick={handleCopy}
            className={`flex gap-2 ${
              isCopied ? "text-green-500" : "text-blue-600"
            } transition-all duration-300`}
            icon={
              isCopied ? (
                <CheckCircle size={24} weight="fill" />
              ) : (
                <Copy size={24} weight="bold" />
              )
            } // Dynamic Icon
          ></MyButton>
        </div>
        <div className="flex flex-col body-one text-center md:text-left">
          designed and self coded. updated 25th January, 2025.
        </div>
      </div>
      <div className="md:hidden w-full h-[1px] bg-neutral-300 "></div>
      <div className="flex flex-col gap-4">
        <p className="heading-three md:text-left text-center">Find Me Online</p>
        <div className="flex flex-row items-center justify-center gap-6 flex-wrap">
          {followLinks.map((item) => (
            <a key={item.id} href={item.link} target="_blank" rel="noreferrer">
              <div className="">
                <img
                  src={item.image}
                  alt={item.id}
                  className="hover:scale-110 h-16 w-16 transition ease-in-out duration-[300ms]"
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Footer;
