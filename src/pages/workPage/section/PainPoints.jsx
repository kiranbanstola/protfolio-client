import React from "react";
import ImageViewer from "../../../components/ui/ImageViewer";

const PainPoints = ({ painpoint, painpoints }) => {
  return (
    <section className="flex flex-col  gap-[24px]">
      {/* Painpoints Section */}
      {painpoints && (
        <div className="flex flex-col gap-[16px]">
          <div className="flex flex-col gap-[8px]">
            <div className="sectionheading ">Pain Points</div>
            <div className="sectiontagline">{painpoint}</div>
          </div>
          <div className="flex flex-col gap-[8px] ">
            {painpoints.map((map, index) => (
              <div key={index}>
                <ImageViewer src={map.image.asset.url} />
                <div className="imagecaption">{map.imgcaption}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default PainPoints;
