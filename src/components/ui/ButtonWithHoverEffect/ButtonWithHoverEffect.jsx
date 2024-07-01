import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ButtonWithHoverEffect.css";
import { ArrowUpRight } from "@phosphor-icons/react";
import MyButton from "../MyButton";

const ButtonWithHoverEffect = ({ children, reveal, text, link }) => {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const handleClick = () => {
    if (link) {
      if (link.startsWith("http")) {
        window.open(link, "_blank", "noopener,noreferrer"); // External link
      } else if (link.startsWith("mailto:")) {
        window.location.href = link; // Email link
      } else {
        navigate(link); // Internal route
      }
    }
  };
  return (
    <div
      className="button-container"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      <MyButton
        type="secondarybutton"
        className="my-button h-fit w-fit flex flex-row gap-3 items-center"
      >
        {children}
        {text}
        <ArrowUpRight size={24} />
      </MyButton>
      <div className={`reveal-div ${isHovered ? "visible" : ""}`}>
        <img src={reveal} alt="" className="h-12" />
      </div>
    </div>
  );
};

export default ButtonWithHoverEffect;
