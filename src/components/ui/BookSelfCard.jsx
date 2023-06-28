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
          {showPill && (
            <Pill
              text={text}
              color={color}
              className={isHovered ? "hoverstate" : ""}
            />
          )}
        </span>
        <img
          src={bookimage}
          alt=""
          className={`break-inside rounded-r-[16px] rounded-l-[8px] ${
            isHovered ? "hoverstate" : ""
          }`}
        />
      </div>
    </a>
  );
};

export default BookSelfCard;
