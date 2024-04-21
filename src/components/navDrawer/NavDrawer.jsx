import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import cn from "classnames";
import headerData from "../header/headerData";
import { X } from "@phosphor-icons/react";

const NavDrawer = ({ pathname, isOpened, toggleDrawer }) => {
  const drawerRef = useRef(null);

  useEffect(() => {
    const drawerElement = drawerRef.current;

    if (isOpened) {
      gsap.to(drawerElement, {
        x: "0%",
        duration: 0.5,
        ease: "easeIn",
      });
    } else {
      gsap.to(drawerElement, {
        x: "100%",
        duration: 0.5,
        ease: "easeIn",
      });
    }
  }, [isOpened]);

  const handleIconClick = () => {
    toggleDrawer();
  };

  return (
    <div
      ref={drawerRef}
      className={cn(
        "fixed z-[100] top-0 left-0 right-0 bg-base-white h-full w-full translate-x-0  "
      )}
    >
      <div className="flex justify-end mx-[16px] my-[24px]">
        <div className="header-bg-square" onClick={handleIconClick}>
          <X size={24} />
        </div>
      </div>

      <div className="flex flex-col gap-[24px] px-[32px] overflow-y-auto ">
        {headerData.map((item) => (
          <Link
            key={item.id}
            to={item.link}
            className={cn("display-one text-left ", {
              "text-charcoal_grey-900 underline ": item.link === pathname,
              "text-charcoal_grey-400 ": item.link !== pathname,
            })}
            onClick={toggleDrawer}
          >
            {item.title}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default NavDrawer;
