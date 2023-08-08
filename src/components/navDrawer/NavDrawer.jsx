import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { IconX } from "@tabler/icons-react";
import { gsap } from "gsap";
import cn from "classnames";
import headerData from "../header/headerData";

const NavDrawer = ({ pathname, isOpened, toggleDrawer }) => {
  const drawerRef = useRef(null);

  useEffect(() => {
    const drawerElement = drawerRef.current;

    if (isOpened) {
      gsap.to(drawerElement, {
        x: "0%",
        duration: 0.3,
        ease: "power3.in",
      });
    } else {
      gsap.to(drawerElement, {
        x: "100%",
        duration: 0.3,
        ease: "power3.out", // Corrected easing for closing animation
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
        "fixed z-50 top-0 left-0 right-0 bg-neutral-0 h-screen w-full ",
        {
          hidden: !isOpened,
        }
      )}
    >
      <div className="flex justify-end mx-[16px] my-[24px]">
        {/* <Link to="/">
          <div className="header-bg-square">
            <img src={logo} alt="logo" className="w-[40px] aspect-auto" />
          </div>
        </Link> */}
        <div className="header-bg-square" onClick={handleIconClick}>
          <IconX size={24} />
        </div>
      </div>

      <div className="flex flex-col gap-[48px] overflow-y-auto ">
        {headerData.map((item) => (
          <Link
            key={item.id}
            to={item.link}
            className={cn("heading-two text-center", {
              "text-neutral-800 underline ": item.link === pathname,
              "text-neutral-500 ": item.link !== pathname,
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
