import React from "react";
import HeadingDescCard from "../../../components/casestudy/HeadingDescCard";

const Goal = ({ goal }) => {
  if (!goal) {
    return null;
  }

  return (
    <section className="flex flex-col gap-[48px]">
      {/* Goal Section */}
      {goal?.overview && (
        <div className="flex flex-col  gap-[8px]">
          <div className="sectionheading ">Goal</div>
          <div className="sectiontagline">{goal?.overview}</div>
        </div>
      )}

      {/*Success  Metrics*/}
      {goal?.successmetrics && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]">
          {goal?.successmetrics.map((item, index) => (
            <div key={index}>
              <HeadingDescCard
                heading={item.heading}
                description={item.description}
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Goal;
