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
        "fixed z-50 top-0 left-0 right-0 bg-background-neutral h-screen w-full translate-x-0  "
      )}
    >
      <div className="flex justify-end mx-[16px] my-[24px]">
        {/* <Link to="/">
          <div className="header-bg-square">
            <img src={logo} alt="logo" className="w-[40px] aspect-auto" />
          </div>
        </Link> */}
        <div className="header-bg-square" onClick={handleIconClick}>
          <X size={24} />
        </div>
      </div>

      <div className="flex flex-col gap-[48px] overflow-y-auto ">
        {headerData.map((item) => (
          <Link
            key={item.id}
            to={item.link}
            className={cn("heading-two text-center", {
              "text-content-primary underline ": item.link === pathname,
              "text-content-tertiary ": item.link !== pathname,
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
