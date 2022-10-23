import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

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
    <div className=" bg-neutral-200 mt-[120px]">
      <div className=" max-w-[1040px] mx-auto pt-[120px] px-[20px]  py-[25px] ">
        {/* Contact Me Setion */}
        <section className=" grid grid-col bg-neutral-700 text-brand-light rounded-[32px] justify-items-center text-center py-[56px] gap-[8px]">
          <span>GOT AN IDEA?</span>
          <h1>Let's Build the Product Together.</h1>
          <span></span>
        </section>

        {/* Follow Me Setion */}
        <section className="grid grid-col justify-items-center text-center py-[56px] gap-[8px]">
          <span>FOLLOW ME ON</span>
          <div className="flex items-center mt-[16px] gap-[60px]">
            {followLinks.map((item) => (
              <a
                key={item.id}
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="display-2 hover:text-brand-primary"
              >
                {item.name}
              </a>
            ))}
          </div>
        </section>

        {/* More and Footer */}
        <section className="flex flex-row md:flex-col  gap-[120px] justify-between  ">
          <div className="grid grid-cols gap-[60px]  "></div>

          <div className="Explore-ul gap-[24px] ">
            <div className="text-[18px] mb-[18px] ">EXPLORE </div>
            <div className="grid grid-cols  gap-[12px] ">
              <Link to="/">Home</Link>
              <Link to="/about">About</Link>
              <Link to="/works">Works</Link>
              <Link to="/blogs">Blogs</Link>
            </div>
          </div>
        </section>
        <div className="flex justify-end  items-center gap-[4px] ">
          <IconCopyright size={18} color="grey" stroke={2} />
          2022 Kiran Banstola.
        </div>
      </div>
    </div>
  );
};

export default Footer;
