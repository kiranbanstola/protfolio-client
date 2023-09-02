import React from "react";
import HeadingDescCard from "../../../components/casestudy/HeadingDescCard";

const UsabilityStudy = ({ usabilitystudies }) => {
  if (!usabilitystudies) {
    return null;
  }
  return (
    <section className="flex flex-col  gap-[48px]">
      {/* Usability Studies */}
      {usabilitystudies && (
        <div className="flex flex-col gap-[16px]">
          <div className="sectionheading ">Usability Studies</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]">
            {usabilitystudies.map((item, index) => (
              <div key={index}>
                <HeadingDescCard
                  heading={item.heading}
                  description={item.description}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default UsabilityStudy;
