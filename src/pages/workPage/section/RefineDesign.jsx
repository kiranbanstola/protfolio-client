import React from "react";
import ImageViewer from "../../../components/ui/ImageViewer";

const RefineDesign = ({ refinedesign, mockups, accessibility }) => {
  return (
    <div className="flex flex-col  gap-[48px]">
      {/* Heading */}
      {refinedesign && (
        <div>
          <div className="heading-two text-neutral-800">
            {refinedesign.heading}
          </div>
          <div className="body-one text-neutral-700">
            {refinedesign.description}
          </div>
        </div>
      )}

      {/* Mockups */}
      {mockups && (
        <div>
          <div className="heading-four"> Mockups</div>
          <div className="flex flex-col gap-[8px] ">
            {mockups.map((map, index) => (
              <div key={index}>
                <ImageViewer src={map.image.asset.url} />
                <div className="body-one italic text-center text-neutral-600">
                  {map.imgcaption}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Accessibility  */}
      {accessibility && (
        <div className="flex flex-col body-one text-neutral-700 gap-[16px]">
          <div className="heading-two text-neutral-800 gap-[8px] ">
            Accessibility Consideration
          </div>
          <div className="flex flex-col body-one text-neutral-700 gap-[8px]">
            {accessibility.map((map, index) => (
              <div key={index}>{map.consideration}</div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default RefineDesign;
