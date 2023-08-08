import { Fragment } from "react";
import ImageViewer from "../../../components/ui/ImageViewer";

const Persona = ({ persona, personas }) => (
  <section className="flex flex-col  ">
    {/* Perosna Section */}
    {personas && (
      <div className="flex flex-col gap-[24px]">
        <Fragment className="flex flex-col gap-[16px]">
          <div className="heading-two text-neutral-800 ">Persona</div>
          <div className="body-one text-neutral-700">{persona}</div>
        </Fragment>
        {personas.map((map, index) => (
          <Fragment key={index}>
            <ImageViewer src={map.image.asset.url} />
            <div className="body-one italic text-center text-neutral-600">
              {map.imgcaption}
            </div>
          </Fragment>
        ))}
      </div>
    )}
  </section>
);

export default Persona;
