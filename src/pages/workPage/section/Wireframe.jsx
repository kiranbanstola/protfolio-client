import React from "react";
import ImageViewer from "../../../components/ui/ImageViewer";

const Wireframe = ({
  wireframe,
  paperwireframe,
  digitalwireframe,
  lowfiwireframe,
  usabilitystudies,
}) => {
  return (
    <div className="flex flex-col  gap-[48px]">
      {/* Heading */}
      {wireframe && (
        <div>
          <div className="heading-two text-neutral-800">
            {wireframe.heading}
          </div>
          <div className="body-one text-neutral-700">
            {wireframe.description}
          </div>
        </div>
      )}

      {/* Paper Wireframe */}
      {paperwireframe && (
        <div>
          <div className="heading-four"> Digital Wireframe</div>
          <div className="flex flex-col gap-[8px] ">
            {paperwireframe.map((map, index) => (
              <div key={index}>
                <div> Mockup {index + 1}</div>
                <ImageViewer src={map.image.asset.url} />
                <div className="body-one italic text-center text-neutral-600">
                  {map.imgcaption}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Digital Wireframe */}
      {digitalwireframe && (
        <div>
          <div className="heading-four"> Digital Wireframe</div>
          <div className="flex flex-col gap-[8px] ">
            {digitalwireframe.map((map, index) => (
              <div key={index}>
                <div> Mockup {index + 1}</div>
                <ImageViewer src={map.image.asset.url} />
                <div className="body-one italic text-center text-neutral-600">
                  {map.imgcaption}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Low fidelity */}
      {lowfiwireframe && (
        <div>
          <div className="heading-four"> Low Fidelity Wireframe</div>
          <div className="flex flex-col gap-[8px] ">
            {lowfiwireframe.map((map, index) => (
              <div key={index}>
                <div> Mockup {index + 1}</div>
                <ImageViewer src={map.image.asset.url} />
                <div className="body-one italic text-center text-neutral-600">
                  {map.imgcaption}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Usability Studies */}
      {usabilitystudies && (
        <div className="flex flex-col body-one text-neutral-700 gap-[16px]">
          <div className="heading-two text-neutral-800 gap-[8px] ">
            Usability Studies
          </div>
          <div className="flex flex-col body-one text-neutral-700 gap-[8px]">
            {usabilitystudies.map((map, index) => (
              <div key={index}>{map.finding}</div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Wireframe;
