import React from "react";

const NowCard = ({ heading, description }) => {
  return (
    <section className="card-24 flex flex-col p-[24px] gap-[8px]">
      <span className="heading-three text-neutral-800">{heading}</span>
      <span className="body-one text-neutral-600">{description}</span>
    </section>
  );
};

export default NowCard;
