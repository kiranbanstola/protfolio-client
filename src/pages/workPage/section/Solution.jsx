import React from "react";
import CustomPortableText from "../../../components/CustomPortableText/CustomPortableText";

const Solution = ({ solution }) => {
  if (!solution) {
    return null;
  }
  return (
    <section className="flex flex-col gap-[48px] ">
      {/* Problem Section */}
      {solution?.overview && <CustomPortableText value={solution.overview} />}
    </section>
  );
};

export default Solution;
