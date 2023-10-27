import React from "react";

const MessageSection = () => {
  return (
    <section className=" text-[24px] md:text-[32px] italic font-GTregular text-center text-primary-main flex-nowrap">
      "Best product are those which are{" "}
      <span className="line-through text-content-tertiary ">
        Product-Centric
      </span>{" "}
      <span className="highlight ">User-Centric</span> and have seamless{" "}
      <span className="line-through text-content-tertiary"> Interface</span>{" "}
      <span className="highlight ">User Experience</span>."
    </section>
  );
};

export default MessageSection;
