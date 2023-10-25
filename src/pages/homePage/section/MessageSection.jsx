import React from "react";

const MessageSection = () => {
  return (
    <section className=" text-[24px] md:text-[32px] italic font-CGregular text-center text-primary-main flex-nowrap">
      "Best product are those which are{" "}
      <span className="line-through text-content-tertiary ">
        Product-Centric
      </span>{" "}
      <span className="underline font-semibold">User-Centric</span> and have
      seamless{" "}
      <span className="line-through text-content-tertiary"> Interface</span>{" "}
      {/* <span className="textbg3">User Experience</span>." */}
      <span className="underline font-semibold">User Experience</span>."
    </section>
  );
};

export default MessageSection;
