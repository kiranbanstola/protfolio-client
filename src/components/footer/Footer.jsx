import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import MyButton from "../../components/ui/MyButton";
import logo from "../../assets/image/logo.png";

import { IconCopyright } from "@tabler/icons";
import PageView from "../pageView/PageView";

const followLinks = [
  {
    id: "linkedin",
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/kiranbanstola",
  },
  {
    id: "figma",
    name: "Figma",
    link: "https://www.figma.com/@kiranbanstola",
  },
  {
    id: "behance",
    name: "Behance",
    link: "https://www.behance.net/kiranbanstola",
  },
  {
    id: "dribbble",
    name: "Dribbble",
    link: "https://dribbble.com/Kiranbanstola",
  },
];

const Footer = () => {
  // Function to handle link visit
  const navigate = useNavigate();

  return (
    <div className=" bg-neutral-50 mt-[75px] ">
      <PageView className="pt-[120px] px-[20px]  py-[25px]">
        {/* Contact Me Setion */}
        <section className="flex flex-col bg-brand-light text-brand-main rounded-[32px] justify-items-center text-center px-[16px] py-[48px] gap-[8px]">
          <span className="caption-one">GOT AN IDEA?</span>
          <h1 className="heading-two">Let's Build the Product Together.</h1>
          <span className="mt-[16px]">
            <MyButton type="borderbutton" onClick={() => navigate("/contact")}>
              Get in Touch
            </MyButton>
          </span>
        </section>

        {/* Follow Me Setion */}
        <section className="grid grid-col justify-items-center text-center py-[56px] gap-[8px]">
          <span className="caption-one">FOLLOW ME ON</span>
          <div className="flex flex-col items-center mt-[16px] gap-[48px] md:flex-row">
            {followLinks.map((item) => (
              <a
                key={item.id}
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="heading-two text-neutral-600 hover:text-brand-main"
              >
                {item.name}
              </a>
            ))}
          </div>
        </section>
        <hr />

        {/* Copyright */}
        <section className="mt-[24px] ">
          <span className="flex justify-between  ">
            <div>
              <Link to="/">
                <img src={logo} alt="kiran banstola logo" width="64px" />
              </Link>
            </div>
            <div className="flex items-center caption-two gap-[4px] text-neutral-400">
              Copyright
              <IconCopyright size={16} stroke={1.5} />
              2023 Kiran Banstola.
            </div>
          </span>
        </section>
      </PageView>
    </div>
  );
};

export default Footer;
