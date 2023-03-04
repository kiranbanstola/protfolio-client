import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import cn from "classnames";
import useWindowSize from "../../utils/useWindowSize";
import PageView from "../pageView/PageView";
import { IconBrandFigma, IconBrandLinkedin, IconEqual } from "@tabler/icons";
import logo from "../../assets/image/logo.png";
import headerData from "./headerData";
import NavDrawer from "../navDrawer/NavDrawer.jsx";
// import Button from "../ui/Button";

const socialLinks = [
  {
    icon: IconBrandLinkedin,
    link: "https://www.linkedin.com/in/kiranbanstola",
  },
  { icon: IconBrandFigma, link: "https://www.figma.com/@kiranbanstola" },
];

const Header = () => {
  const { pathname } = useLocation();
  const { width } = useWindowSize();
  const [isNavDrawerOpened, setIsNavDrawerOpened] = useState(false);

  const handleLinkVisit = (link) => {
    window.open(link);
  };
  if (width < 786) {
    return (
      <>
        <PageView className="py-2">
          <div className="flex items-center justify-between">
            <Link to="/">
              <img src={logo} alt="logo" className="h-16" />
            </Link>
            <IconEqual
              size={25}
              className="cursor-pointer"
              onClick={() => setIsNavDrawerOpened((state) => !state)}
            />
          </div>
        </PageView>

        <NavDrawer
          pathname={pathname}
          isOpened={isNavDrawerOpened}
          toggleDrawer={() => setIsNavDrawerOpened((state) => !state)}
        />
      </>
    );
  }

  return (
    <div className="py-[32px]">
      <PageView>
        <div className="flex items-center justify-between">
          <Link to="/">
            <img src={logo} alt="logo" className="h-[48px] aspect-auto" />
          </Link>
          <div className="flex items-center space-x-[32px]">
            <div className="flex items-center space-x-10">
              {headerData.map((header) => (
                <Link
                  key={header.id}
                  to={header.link}
                  className={cn("hover:text-brand-main caption-two", {
                    "text-brand-main border-b-[2px] border-brand-main ":
                      header.link === pathname,
                    "text-neutral-500": header.link !== pathname,
                  })}
                >
                  {header.title}
                </Link>
              ))}
            </div>
            <div className="flex items-center space-x-5">
              {/* <a
                href="https://read.cv/kiranbanstola"
                target="_blank"
                rel="noreferrer"
              >
                <Button type="borderbutton">Resume</Button>
              </a> */}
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
      </PageView>
    </div>
  );
};

export default Header;
