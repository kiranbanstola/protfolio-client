import React from "react";

const TechStackCard = ({ icon, title, image, alt }) => {
  return (
    <div className=" flex flex-col w-full border-[2px] border-neutral-50 rounded-[16px] ">
      <span className=" p-[24px] flex gap-[16px]  items-center">
        <span className="h-[28px] text-neutral-600 ">{icon}</span>
        <span className="body-one font-spmedium text-neutral-800">{title}</span>
      </span>
      <span className=" flex  bg-neutral-50 w-full items-center justify-center rounded-b-[16px]  ">
        <img src={image} alt={alt} className="h-[180px] my-[32px]  " />
      </span>
    </div>
  );
};

export default TechStackCard;
