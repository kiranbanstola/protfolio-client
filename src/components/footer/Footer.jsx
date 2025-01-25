import wrap1 from "../../assets/svg/imessage/wrap1.svg";
import React, { useState } from "react";

import linkedin from "../../assets/image/footer/linkedin.png";
import figma from "../../assets/image/footer/figma.png";
import layers from "../../assets/image/footer/layers.png";
import x from "../../assets/image/footer/x.png";
import PageView from "../pageView/PageView";
import MyButton from "../ui/MyButton";
import { CheckCircle, Copy } from "@phosphor-icons/react";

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
      setTimeout(() => setIsCopied(false), 2000); // Reset state after 2 seconds
    });
  };

  return (
    <PageView>
      <section className="flex flex-col-reverse md:flex-row w-full items-center md:justify-between gap-8 bg-neutral-100 rounded-[48px] p-8 my-32 md:mb-64">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col md:flex-row gap-2 items-center">
            <div
              onClick={() => (window.location = "mailto:hi@kiranbanstola.com")}
              className="flex flex-col gap-4"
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
            <div>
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
          </div>
          <div className="flex flex-col body-two text-center md:text-left">
            designed and self coded. updated 25th January, 2025.
          </div>
        </div>
        <div className="md:hidden w-full h-[1px] bg-neutral-300"></div>
        <div className="flex flex-col gap-4">
          <p className="heading-three md:text-left text-center">
            Find Me Online
          </p>
          <div className="flex flex-row items-center justify-center gap-6 flex-wrap">
            {followLinks.map((item) => (
              <a
                key={item.id}
                href={item.link}
                target="_blank"
                rel="noreferrer"
              >
                <div className="">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="hover:scale-110 h-16 w-16 transition ease-in-out duration-[300ms]"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </PageView>
  );
};

export default Footer;
