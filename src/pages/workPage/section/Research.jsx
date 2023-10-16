import React from "react";
import HeadingDescCard from "../../../components/casestudy/HeadingDescCard";
import CustomPortableText from "../../../components/CustomPortableText/CustomPortableText";

const Research = ({ research }) => {
  if (!research) {
    return null;
  }

  return (
    <section className="flex flex-col gap-[48px]">
      {research?.overview && <CustomPortableText value={research.overview} />}

      {/* Pain Points */}
      {research?.painPoints && (
        <div className="flex flex-col gap-[24px]">
          <div className="sectionsubheading">Pain Points</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]">
            {research?.painPoints.map((point, index) => (
              <div key={index}>
                <HeadingDescCard
                  heading={point.heading}
                  description={point.description}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Research;
