import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import Button from "../../components/ui/Button";

import { IconMessageChatbot, IconCopyright } from "@tabler/icons";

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
    <div className=" bg-neutral-200 mt-[75px] ">
      <div className=" max-w-[1040px] mx-auto pt-[120px] px-[20px]  py-[25px] ">
        {/* Contact Me Setion */}
        <section className=" grid grid-col bg-secondary-light text-secondary-main rounded-[32px] justify-items-center text-center py-[56px] gap-[8px]">
          <span className="label-1-low">GOT AN IDEA?</span>
          <h1 className="heading-2-r">Let's Build the Product Together.</h1>
          <span>
            <Button
              type="secondaryborder"
              icon={<IconMessageChatbot stroke={1.5} />}
              onClick={() => navigate("/contact")}
            >
              Get in Touch
            </Button>
          </span>
        </section>

        {/* Follow Me Setion */}
        <section className="grid grid-col justify-items-center text-center py-[56px] gap-[8px]">
          <span className="label-1-low">FOLLOW ME ON</span>
          <div className="flex flex-col items-center mt-[16px] gap-[60px] md:flex-row">
            {followLinks.map((item) => (
              <a
                key={item.id}
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="display-2 hover:text-secondary-main"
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
                <img
                  src="./image/headerlogo.png"
                  alt="kiran banstola logo"
                  width="64px"
                />
              </Link>
            </div>
            <div className="flex items-center gap-[4px] text-neutral-500">
              Copyright
              <IconCopyright size={16} stroke={1.5} />
              2022 Kiran Banstola.
            </div>
          </span>
        </section>
      </div>
    </div>
  );
};

export default Footer;
