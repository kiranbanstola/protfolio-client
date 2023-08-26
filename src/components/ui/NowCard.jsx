import React from "react";

const NowCard = ({ heading, description }) => {
  return (
    <section className=" flex flex-col gap-[8px] ">
      <span className="heading-four text-neutral-800">{heading}</span>
      <span className="body-one text-neutral-600">{description}</span>
    </section>
  );
};

export default NowCard;
