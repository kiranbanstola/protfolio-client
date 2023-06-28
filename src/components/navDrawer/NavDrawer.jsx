import "react-modern-drawer/dist/index.css";
import { Link } from "react-router-dom";
import { IconX } from "@tabler/icons-react";
import Drawer from "react-modern-drawer";
import cn from "classnames";
import headerData from "../header/headerData";

const NavDrawer = ({ pathname, isOpened, toggleDrawer }) => {
  return (
    <Drawer
      open={isOpened}
      onClose={toggleDrawer}
      direction="right"
      size="100%"
      className="rounded-l-[14px]"
    >
      <div className="p-[16px]">
        <div className="flex justify-end mt-[16px] p-[8px]">
          <IconX size={32} onClick={toggleDrawer} />
        </div>

        <div className="flex flex-col gap-[48px] mt-[32px]">
          {headerData.map((item) => (
            <Link
              key={item.id}
              to={item.link}
              className={cn(" heading-two text-center", {
                "text-neutral-800 underline ": item.link === pathname,
                "text-neutral-400 ": item.link !== pathname,
              })}
              onClick={toggleDrawer}
            >
              {item.title}
            </Link>
          ))}
        </div>
      </div>
    </Drawer>
  );
};

export default NavDrawer;
