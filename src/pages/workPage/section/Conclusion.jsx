import React from "react";
import HeadingDescCard from "../../../components/casestudy/HeadingDescCard";

const Conclusion = ({ conclusion }) => {
  if (!conclusion) {
    return null;
  }

  return (
    <section className="flex flex-col gap-[48px]">
      {/* Outcome */}
      {conclusion.outcome && (
        <div className="flex flex-col gap-[24px]">
          <div className="sectionheading ">Outcome</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]">
            {conclusion.outcome.map((outcome, index) => (
              <div key={index}>
                <HeadingDescCard
                  heading={outcome.heading}
                  description={outcome.description}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Takeaways */}
      {conclusion.takeaways && (
        <div className="flex flex-col gap-[24px]">
          <div className="sectionheading ">Takeaways</div>
          <div className="sectiontagline">{conclusion.takeaways}</div>
        </div>
      )}
    </section>
  );
};

export default Conclusion;
