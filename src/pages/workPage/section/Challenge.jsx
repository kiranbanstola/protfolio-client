import React from "react";
import ImageViewer from "../../../components/ui/ImageViewer";
import CustomPortableText from "../../../components/CustomPortableText/CustomPortableText";

const Challenge = ({ challenge }) => {
  if (!challenge) {
    return null;
  }

  return (
    <section className="flex flex-col gap-[48px]">
      {challenge?.overview && <CustomPortableText value={challenge.overview} />}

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
