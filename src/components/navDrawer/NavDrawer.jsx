import "react-modern-drawer/dist/index.css";
import { Link } from "react-router-dom";
import { IconBrandFigma, IconBrandLinkedin, IconX } from "@tabler/icons-react";
import Drawer from "react-modern-drawer";
import cn from "classnames";
import headerData from "../header/headerData";

const socialLinks = [
  {
    icon: IconBrandLinkedin,
    link: "https://www.linkedin.com/in/kiranbanstola",
  },
  { icon: IconBrandFigma, link: "https://www.figma.com/@kiranbanstola" },
];

const NavDrawer = ({ pathname, isOpened, toggleDrawer }) => {
  const handleLinkVisit = (link) => {
    window.open(link);
  };
  return (
    <Drawer
      open={isOpened}
      onClose={toggleDrawer}
      direction="right"
      size={300}
      className="rounded-l-[14px]"
    >
      <div className="p-[16px]">
        <div className="flex justify-end">
          <IconX className="cursor-pointer" onClick={toggleDrawer} />
        </div>

        <div className="flex flex-col gap-[48px] mt-[32px]">
          {headerData.map((item) => (
            <Link
              key={item.id}
              to={item.link}
              className={cn(" heading-three text-center", {
                "text-brand-main": item.link === pathname,
                "text-neutral-400": item.link !== pathname,
              })}
              onClick={toggleDrawer}
            >
              {item.title}
            </Link>
          ))}
          <div className="flex items-center justify-center gap-[48px] mt-[32px]">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <div
                  onClick={() => handleLinkVisit(link.link)}
                  className="cursor-pointer"
                  key={link.link}
                >
                  <Icon size={48} stroke={1.75} className="text-neutral-600" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Drawer>
  );
};

export default NavDrawer;
