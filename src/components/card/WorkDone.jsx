import Chip from "../../components/ui/Chip";

const WorkDone = ({
  imageUrl,
  cardBackground,
  alt,
  projectName,
  projectDesc,
  iconweb,
  iconandroid,
  iconios,
  weblinkpath,
  androidlinkpath,
  ioslinkpath,
  chipText,
}) => {
  return (
    <div className="flex flex-col sm:flex-row  gap-[24px]">
      <figure
        className="flex place-content-center  w-full sm:w-1/3 h-[220px]  shadow-sm  items-center "
        style={{ backgroundColor: cardBackground }}
      >
        <img src={imageUrl} alt={alt} className="object-contain  p-[60px] " />
      </figure>
      <section className=" w-full sm:w-2/3 ">
        <div className="flex w-full  flex-col gap-[8px]">
          {/* Chip div */}
          <div>
            <Chip chipText={chipText} />
          </div>
          {/* Project Name */}
          <div className="h1">{projectName}</div>
          <div className="body-3">{projectDesc}</div>
          {/* Platform Name */}
          <div className="flex justify-between">
            <div className="flex items-center gap-[8px]">
              <a href={weblinkpath} rel="noreferrer" target="_blank">
                {iconweb}
              </a>
              <a href={androidlinkpath} rel="noreferrer" target="_blank">
                {iconandroid}
              </a>
              <a href={ioslinkpath} rel="noreferrer" target="_blank">
                {iconios}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WorkDone;
