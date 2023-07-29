import React from "react";
import ImageViewer from "../../../components/ui/ImageViewer";

const PainPoints = ({ painpoint, painpoints }) => {
  return (
    <div className="flex flex-col  gap-[48px]">
      <div className="flex flex-col gap-[16px]"></div>
      {/* Perosna Section */}
      {painpoints && (
        <div>
          <div className="flex flex-col gap-[16px]">
            <div className="heading-two text-neutral-800 ">Pain Points</div>
            <div className="body-one text-neutral-700">{painpoint}</div>
          </div>
          <div className="flex flex-col gap-[8px] ">
            {painpoints.map((map, index) => (
              <div key={index}>
                <div> Painpoints {index + 1}</div>
                <ImageViewer src={map.image.asset.url} />
                <div className="body-one italic text-center text-neutral-600">
                  {map.imgcaption}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PainPoints;
