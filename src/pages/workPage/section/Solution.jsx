import React from "react";
import ImageViewer from "../../../components/ui/ImageViewer";

const Solution = ({ solution }) => {
  if (!solution) {
    return null;
  }
  return (
    <section className="flex flex-col gap-[48px] ">
      {/* Problem Section */}

      {solution?.overview && (
        <div className="flex flex-col gap-[8px]">
          <div className="sectionheading">Solution</div>
          <div className="sectiontagline">{solution?.overview}</div>
        </div>
      )}
      {solution?.solutionimage.map((solutionimage, index) => (
        <div key={index}>
          <ImageViewer src={solutionimage?.image.asset.url} />
        </div>
      ))}
    </section>
  );
};

export default Solution;
