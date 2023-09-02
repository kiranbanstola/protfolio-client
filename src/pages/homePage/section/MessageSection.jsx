import React from "react";

const MessageSection = () => {
  return (
    <section className="text-[40px] font-avertaregular text-center text-primary-main">
      "Best product are those which are{" "}
      <span className="line-through text-content-tertiary ">
        Product-Centric
      </span>{" "}
      <span className="textbg2">User-Centric</span> and have seamless{" "}
      <span className="line-through text-content-tertiary"> Interface</span>{" "}
      <span className="textbg1">User Experience</span>."
    </section>
  );
};

export default MessageSection;
