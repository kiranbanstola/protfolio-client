import React from "react";
import CustomPortableText from "../../../components/CustomPortableText/CustomPortableText";

const Background = ({ background }) => {
  if (!background) {
    return null;
  }
  return (
    <section className="flex flex-col gap-[48px] ">
      {background && <CustomPortableText value={background.overview} />}
    </section>
  );
};

export default Background;
