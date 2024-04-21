import React, { useEffect, useRef } from "react";
import { X } from "@phosphor-icons/react";
import PageView from "../../pageView/PageView";
import gsap from "gsap";

const QuickLookCard = ({ isOpened, toggleDrawer, onViewDetails, children }) => {
  const drawerRef = useRef(null);

  useEffect(() => {
    const drawerElement = drawerRef.current;

    if (isOpened) {
      document.body.style.overflow = "hidden";

      gsap.to(drawerElement, {
        x: "0%",
        duration: 0.5,
        ease: "easeIn",
      });
    } else {
      document.body.style.overflow = "auto";

      gsap.to(drawerElement, {
        x: "100%",
        duration: 0.5,
        ease: "easeIn",
      });
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpened]);

  const handleIconClick = () => {
    toggleDrawer();
  };

  const handleViewDetailsClick = () => {
    onViewDetails();
  };

  return (
    <div
      ref={drawerRef}
      className="fixed top-0 left-0 max-h-screen max-w-full z-50 backdrop-blur-xl bg-emerald-400"
    >
      <PageView className=" mt-[80px] bg-background-neutral rounded-3xl p-[32px] h-screen w-screen shadow-xl">
        <div className="flex justify-end mx-[16px] my-[24px]">
          <div className="header-bg-square" onClick={handleIconClick}>
            <X size={24} />
          </div>
          <button onClick={handleViewDetailsClick}>View Details</button>
        </div>
        {children}
      </PageView>
    </div>
  );
};

export default QuickLookCard;
