import cn from "classnames";
import { IconBrandFigma, IconBrandLinkedin } from "@tabler/icons";
import { Link, useLocation } from "react-router-dom";

const socialLinks = [
  {
    icon: IconBrandLinkedin,
    link: "https://www.linkedin.com/in/kiranbanstola",
  },
  { icon: IconBrandFigma, link: "https://www.figma.com/@kiranbanstola" },
];

const Header = () => {
  const { pathname } = useLocation();

  const handleLinkVisit = (link) => {
    window.open(link);
  };
  return (
    <div className=" flex top-0 right-0 px-2 py-2 my-6 z-50 w-100 max-w-[1040px] mx-auto items-center justify-between">
      {/* Header Logo */}
      <div className="">
        <img
          src="./image/headerlogo.png"
          alt="kiran banstola logo"
          className="h-[50px]"
        />
      </div>
      <div className="flex items-center space-x-5">
        {/* For Pages */}
        <div className="flex items-center px-5 ">
          <ul className="nav-font flex justify-between space-x-10 ">
            <Link
              to="/"
              className={cn("hover:text-secondary-main", {
                "text-secondary-main": pathname === "/",
              })}
            >
              Home.
            </Link>
            <Link
              to="/about"
              className={cn("hover:text-secondary-main", {
                "text-secondary-main": pathname === "/about",
              })}
            >
              About.
            </Link>
            <Link
              to="/works"
              className={cn("hover:text-secondary-main", {
                "text-secondary-main": pathname === "/works",
              })}
            >
              Works.
            </Link>
            <Link
              to="/blogs"
              className={cn("hover:text-secondary-main", {
                "text-secondary-main": pathname === "/blogs",
              })}
            >
              Blogs.
            </Link>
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
