import React from "react";
import CustomPortableText from "../../../components/CustomPortableText/CustomPortableText";

const Detail = ({ detail }) => {
  if (!detail) {
    return null;
  }
  return (
    <section className="flex flex-col gap-[48px] ">
      {detail && (
        <div>
          <CustomPortableText value={detail.overview} />
        </div>
      )}
    </section>
  );
};

export default Detail;
