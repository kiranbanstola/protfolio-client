import React from "react";
import HeadingDescCard from "../../../components/casestudy/HeadingDescCard";

const Goal = ({ accessibility }) => {
  if (!accessibility) {
    return null;
  }
  return (
    <section className="flex flex-col gap-[48px]">
      {accessibility && (
        <div className="flex flex-col gap-[16px]">
          <div className="sectionsubheading">Accessibility</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]">
            {accessibility?.map((point, index) => (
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

export default Goal;
