// dropdownItems.js
import {
  ChatCircleDots,
  FigmaLogo,
  LinkedinLogo,
  ReadCvLogo,
} from "@phosphor-icons/react";

const dropdownItems = [
  {
    icon: <LinkedinLogo size={24} weight="bold" />,
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/kiranbanstola/",
  },
  {
    icon: <FigmaLogo size={24} weight="bold" />,
    name: "Figma",
    link: "https://www.figma.com/@kiranbanstola",
  },
  {
    icon: <ReadCvLogo size={24} weight="bold" />,
    name: "Resume",
    link: "https://drive.google.com/file/d/1tQSOC2EpEo3VrcdCEvt25tSOK_O6iG5E/view?usp=sharing",
  },
  {
    icon: <ChatCircleDots size={24} weight="bold" />,
    name: "Contact",
    link: "/contact",
  },
];

export default dropdownItems;
