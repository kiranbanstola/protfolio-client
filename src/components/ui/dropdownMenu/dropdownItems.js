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
    openInNewTab: true, // Add this property for links that should open in a new tab
  },
  {
    icon: <FigmaLogo size={24} weight="bold" />,
    name: "Figma",
    link: "https://www.figma.com/@kiranbanstola",
    openInNewTab: true,
  },
  {
    icon: <ReadCvLogo size={24} weight="bold" />,
    name: "Resume",
    link: "https://drive.google.com/file/d/1gl8U04fCfqpWICN4OPQug2PO-X4FsuI4/view?usp=sharing",
    openInNewTab: true,
  },
  {
    icon: <ChatCircleDots size={24} weight="bold" />,
    name: "Contact",
    link: "/contact",
    openInNewTab: false, // Links that should not open in a new tab
  },
];

export default dropdownItems;
