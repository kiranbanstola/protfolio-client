import React from "react";

const HeadingDescCard = ({ heading, description }) => {
  return (
    <div className="flex flex-col gap-[8px] card-32v2 p-[24px] ">
      <p className="sectionsubheading">{heading}</p>
      <p className="sectionbody">{description}</p>
    </div>
  );
};

export default HeadingDescCard;
