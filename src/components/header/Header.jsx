import { Twitter, Figma } from "react-feather";
import { Link } from "react-router-dom";

const socialLinks = [
  { icon: Twitter, link: "https://twitter.com/kiranbanstola" },
  { icon: Figma, link: "https://www.figma.com/@kiranbanstola" },
];

const Header = () => {
  // Function to handle link visit
  const handleLinkVisit = (link) => {
    window.open(link);
  };
  return (
    <div className=" flex top-0 right-0 py-2 z-50 w-100 max-w-[1280px] mx-auto relative items-center justify-between">
      {/* LHeader Logo */}
      <div className="">LOGO</div>
      <div className="flex item-center space-x-5">
        {/* For Pages */}
        <div className="flex items-center px-5 ">
          <ul className=" nav-Font flex justify-between  space-x-10 ">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/works">Works</Link>
            <Link to="/contact">Contact</Link>
          </ul>
        </div>

        {/* For social Medial link */}
        <div className="flex items-center space-x-5">
          {socialLinks.map((link) => {
            const Icon = link.icon;
            return (
              <div
                onClick={() => handleLinkVisit(link.link)}
                className="cursor-pointer"
                key={link.link}
              >
                <Icon size={24} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Header;
