import React from "react";
import ImageViewer from "../../../components/ui/ImageViewer";

const Problem = ({ problem }) => {
  if (!problem) {
    return null;
  }

  return (
    <section className="flex flex-col gap-[48px] ">
      {/* Problem Section */}

      {problem?.overview && (
        <div className="flex flex-col gap-[8px]">
          <div className="sectionheading">Problem</div>
          <div className="sectiontagline ">{problem?.overview}</div>
        </div>
      )}
      {problem?.problemimage.map((problemimage, index) => (
        <div key={index}>
          <ImageViewer src={problemimage?.image.asset.url} />
        </div>
      ))}
    </section>
  );
};

export default Problem;
