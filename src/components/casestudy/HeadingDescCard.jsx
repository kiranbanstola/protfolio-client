import React from "react";

const HeadingDescCard = ({ heading, description }) => {
  return (
    <div className="flex flex-col gap-2 card-32v2 p-6 ">
      <p className="sectionsubheading">{heading}</p>
      <p className="sectionbody">{description}</p>
    </div>
  );
};

export default HeadingDescCard;
