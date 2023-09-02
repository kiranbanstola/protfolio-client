import React from "react";
import ImageViewer from "../../../components/ui/ImageViewer";

const Challenge = ({ challenge }) => {
  if (!challenge) {
    return null;
  }

  return (
    <section className="flex flex-col gap-[48px]">
      {/* Challenges */}
      {challenge?.overview && (
        <div className="flex flex-col gap-[8px]">
          <div className="sectionheading">Challenge</div>
          <div className="sectiontagline">{challenge?.overview}</div>
        </div>
      )}

      {/* Challenge Design */}
      {challenge?.points && (
        <div className="flex flex-col gap-[24px]">
          {challenge?.points.map((points, index) => (
            <div key={index} className="flex flex-col gap-[16px]">
              <div className="flex flex-col gap-[8px]">
                <div className="sectionsubheading">{points.heading}</div>
                <div className="sectionbody">{points.description}</div>
              </div>
              <ImageViewer src={points.image.asset.url} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Challenge;
