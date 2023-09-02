import React from "react";
import ImageViewer from "../../../components/ui/ImageViewer";

const Mockups = ({ mockups }) => {
  if (!mockups) {
    return null;
  }
  return (
    <section className="flex flex-col gap-[48px]">
      {/* Mockups */}
      {mockups && (
        <div className="flex flex-col gap-[8px]">
          <div className="sectionheading">Final Design</div>
          <div className="sectiontagline">{mockups.description}</div>
        </div>
      )}

      {/* Mockups Design */}
      {mockups.mockupdesign && (
        <div className="flex flex-col gap-[24px]">
          {mockups.mockupdesign.map((map, index) => (
            <div key={index} className="flex flex-col gap-[16px]">
              <div className="flex flex-col gap-[8px]">
                <div className="sectionsubheading">{map.heading}</div>
                <div className="sectionbody">{map.description}</div>
              </div>
              <ImageViewer src={map.image.asset.url} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Mockups;
