import React from "react";
import Pill from "./Pill";

const BookSelfCard = ({ booklink, bookimage, showPill, text, color }) => {
  const [isHovered, setIsHovered] = React.useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  return (
    <a href={booklink} target="_blank" rel="noreferrer">
      <div
        className={`mr-[32px] mb-[32px] relative ${
          isHovered ? "hoverstate" : ""
        }`}
        onMouseEnter={handleMouseEnter}
      >
        <span className="absolute left-[16px] top-[16px] z-50">
          {showPill && <Pill text={text} color={color} />}
        </span>
        <img
          src={bookimage}
          alt=""
          className={`break-inside rounded-r-[16px] shadow-md  ${
            isHovered ? "hoverstate" : ""
          }`}
        />
      </div>
    </a>
  );
};

export default BookSelfCard;

// drop-shadow(0 0.2rem 0.8rem rgba(0, 0, 0, 0.2));
