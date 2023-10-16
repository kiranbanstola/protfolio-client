import React from "react";
import CustomPortableText from "../../../components/CustomPortableText/CustomPortableText";

const Wireframe = ({ wireframe }) => {
  if (!wireframe) {
    return null;
  }
  return (
    <section className="flex flex-col gap-[48px]">
      {/* Wireframing */}
      {wireframe?.overview && <CustomPortableText value={wireframe.overview} />}
    </section>
  );
};

export default Wireframe;
