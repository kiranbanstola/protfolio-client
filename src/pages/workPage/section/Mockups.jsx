import React from "react";
import CustomPortableText from "../../../components/CustomPortableText/CustomPortableText";

const Mockups = ({ mockups }) => {
  if (!mockups) {
    return null;
  }
  return (
    <section className="flex flex-col gap-[48px]">
      {mockups?.overview && <CustomPortableText value={mockups.overview} />}
    </section>
  );
};

export default Mockups;
