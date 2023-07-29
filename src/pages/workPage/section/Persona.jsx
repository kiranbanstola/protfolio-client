import ImageViewer from "../../../components/ui/ImageViewer";

const Persona = ({ persona, personas }) => (
  <div className="flex flex-col  gap-[48px]">
    {/* Perosna Section */}
    {personas && (
      <div>
        <div className="flex flex-col gap-[16px]">
          <div className="heading-two text-neutral-800 ">Persona</div>
          <div className="body-one text-neutral-700">{persona}</div>
        </div>
        <div className="flex flex-col gap-[8px] ">
          {personas.map((map, index) => (
            <div key={index}>
              <div> Perosna {index + 1}</div>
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

export default Persona;
