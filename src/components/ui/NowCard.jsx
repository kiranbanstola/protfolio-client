import React from "react";

const NowCard = ({ heading, description }) => {
  return (
    <section className=" flex flex-col gap-[8px] ">
      <span className="heading-four text-content-primary">{heading}</span>
      <span className="body-one text-content-tertiary">{description}</span>
    </section>
  );
};

export default NowCard;
