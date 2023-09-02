import ImageViewer from "../../../components/ui/ImageViewer";

const Persona = ({ persona, personas }) => (
  <section className="flex flex-col gap-[24px] ">
    {/* Perosna Section */}
    {personas && (
      <div className="flex flex-col gap-[16px]">
        <div className="flex flex-col gap-[8px]">
          <div className="sectionheading ">Persona</div>
          <div className="sectiontagline">{persona}</div>
        </div>
        <div className="flex flex-col gap-[8px] ">
          {personas.map((map, index) => (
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

export default Persona;
