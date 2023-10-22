import React from "react";
import CustomPortableText from "../../../components/CustomPortableText/CustomPortableText";

const Background = ({ background }) => {
  if (!background) {
    return null;
  }
  return (
    <section className="flex flex-col gap-[48px] ">
      <CustomPortableText value={background} />
    </section>
  );
};

export default Background;
