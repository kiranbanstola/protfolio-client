import { Link } from "react-router-dom";
import {
  IconCopyright,
  IconBrandFigma,
  IconBrandBehance,
  IconBrandLinkedin,
  IconBrandDribbble,
  IconBrandTwitter,
  IconBrandInstagram,
} from "@tabler/icons";

const socialLinks = [
  {
    icon: IconBrandLinkedin,
    link: "https://www.linkedin.com/in/kiranbanstola",
  },
  { icon: IconBrandFigma, link: "https://www.figma.com/@kiranbanstola" },
  { icon: IconBrandBehance, link: "https://www.behance.net/kiranbanstola" },
  { icon: IconBrandDribbble, link: "https://dribbble.com/Kiranbanstola" },
  { icon: IconBrandTwitter, link: "https://twitter.com/kiranbanstola" },
  { icon: IconBrandInstagram, link: "https://www.instagram.com/design.kiran/" },
];
const Footer = () => {
  // Function to handle link visit
  const handleLinkVisit = (link) => {
    window.open(link);
  };
  return (
    <div className=" bg-[#F7F7F8] mt-[120px]">
      <div className=" max-w-[1040px] mx-auto pt-[120px] px-[20px]  pb-[25px]">
        <div className="flex flex-col md:flex-row flex-auto gap-[120px] justify-between  ">
          <div className="grid grid-rows gap-[60px]  ">
            <div>
              GET IN TOUCH
              <br />
              <h2>Have a project in Mind?</h2>
              <button
                className="py-[6px] px-[12px] border-[3px] border-solid rounded-full border-slate-300 hover:border-slate-400 ease-in-out duration-300 "
                onClick={() =>
                  (window.location = "mailto:banstolakiran11@gmail.com")
                }
              >
                Contact Me
              </button>
            </div>
            <div className="">
              FOLLOW
              <div className="flex items-center mt-[16px] space-x-5 ">
                {socialLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <div
                      onClick={() => handleLinkVisit(link.link)}
                      className="cursor-pointer"
                      key={link.link}
                    >
                      <Icon
                        className=" transition ease-in-out delay-125 hover:duration-[300ms] hover:-translate-y-1 hover:scale-125  hover:stroke-[#4285F4] "
                        size={24}
                        color="grey"
                        stroke="2px"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="Explore-ul gap-[24px] ">
            <div className="text-[18px] mb-[18px] ">EXPLORE </div>
            <div className="grid grid-cols  gap-[12px] ">
              <Link to="/">Home</Link>
              <Link to="/about">About</Link>
              <Link to="/works">Works</Link>
              <Link to="/blogs">Blogs</Link>
            </div>
          </div>
        </div>
        <div className="flex justify-end  items-center gap-[4px] ">
          <IconCopyright
            size={18}
            color="grey"
            stroke={2}
            strokeLinejoin="round"
          />
          2022 Kiran Banstola.
        </div>
      </div>
    </div>
  );
};

export default Footer;
