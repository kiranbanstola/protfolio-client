// dropdownItems.js
import {
  ChatsCircle,
  FigmaLogo,
  LinkedinLogo,
  ReadCvLogo,
} from "@phosphor-icons/react";

import resumethumbnail from "../../assets/image/navbar/resumethumbnail.png";
import figmathumbnail from "../../assets/image/navbar/figmathumbnail.png";
import linkedInthumbnail from "../../assets/image/navbar/linkedInthumbnail.png";

const dropdownItems = [
  {
    icon: <LinkedinLogo size={24} weight="bold" />,
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/kiranbanstola/",
    img: linkedInthumbnail,
    openInNewTab: true,
  },
  {
    icon: <FigmaLogo size={24} weight="bold" />,
    name: "Figma",
    link: "https://www.figma.com/@kiranbanstola",
    img: figmathumbnail,
    openInNewTab: true,
  },
  {
    icon: <ReadCvLogo size={24} weight="bold" />,
    name: "Resume",
    link: "https://drive.google.com/file/d/1PrjTa2wlhxu2W6WCGFtFAv0zEZRqV4nU/view?usp=sharing",
    img: resumethumbnail,
    openInNewTab: true,
  },
  {
    icon: <ChatsCircle size={24} weight="bold" />,
    name: "Contact",
  },
];

export default dropdownItems;
