import React from "react";
import CustomPortableText from "../../../components/CustomPortableText/CustomPortableText";

const Problem = ({ problem }) => {
  if (!problem) {
    return null;
  }

  return (
    <section className="flex flex-col gap-[48px] ">
      {/* Problem Section */}

      {problem?.overview && <CustomPortableText value={problem.overview} />}
    </section>
  );
};

export default Problem;
