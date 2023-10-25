import React from "react";

const NowCard = ({ heading, description }) => {
  return (
    <section className=" flex flex-col gap-[8px] ">
      <span className="heading-three text-content-primary">{heading}</span>
      <span className="tagline text-content-tertiary">{description}</span>
    </section>
  );
};

export default NowCard;
