import React from "react";
import ImageViewer from "../../../components/ui/ImageViewer";

const Wireframe = ({ wireframe }) => {
  if (!wireframe) {
    return null;
  }
  return (
    <section className="flex flex-col gap-[48px]">
      {/* Wireframing */}
      {wireframe && (
        <div className="flex flex-col gap-[8px]">
          <div className="sectionheading">Wireframing</div>
          <div className="sectiontagline">{wireframe.description}</div>
        </div>
      )}

      {/* Paper Wireframe */}
      {wireframe.paperwireframe && (
        <div className="flex flex-col gap-[8px]">
          <div className="sectionsubheading">Paper Wireframe</div>
          <div className="flex flex-col gap-[24px] ">
            {wireframe.paperwireframe.map((map, index) => (
              <div key={index} className="flex flex-col gap-[16px]">
                <div className="sectionbody">{map.description}</div>
                <ImageViewer src={map.image.asset.url} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Digital Wireframe */}
      {wireframe.digitalwireframe && (
        <div className="flex flex-col gap-[8px]">
          <div className="sectionsubheading">Digital Wireframe</div>
          <div className="flex flex-col gap-[24px] ">
            {wireframe.digitalwireframe.map((map, index) => (
              <div key={index} className="flex flex-col gap-[16px]">
                <div className="sectionbody">{map.description}</div>
                <ImageViewer src={map.image.asset.url} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Low Fidelity Wireframe */}
      {wireframe.lofiwireframe && (
        <div className="flex flex-col gap-[8px]">
          <div className="sectionsubheading">Low Fidelity Wireframe</div>
          <div className="flex flex-col gap-[24px] ">
            {wireframe.lofiwireframe.map((map, index) => (
              <div key={index} className="flex flex-col gap-[16px]">
                <div className="sectionbody">{map.description}</div>
                <ImageViewer src={map.image.asset.url} />
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Wireframe;
