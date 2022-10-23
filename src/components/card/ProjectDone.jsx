const ProjectDone = ({
  imageUrl,
  cardBackground,
  alt,
  projectName,
  myRole,
  iconweb,
  iconandroid,
  iconios,
  weblinkpath,
  androidlinkpath,
  ioslinkpath,
}) => {
  return (
    <div>
      <figure
        className="flex place-content-center h-[180px] shadow-sm  items-center "
        style={{ backgroundColor: cardBackground }}
      >
        <img
          src={imageUrl}
          alt={alt}
          className="object-contain  w-[100px] h-[100] "
        />
      </figure>
      <section className=" mt-[12px] ">
        <div className="flex flex-col justify-between">
          <div>{projectName}</div>
          <div className="flex justify-between">
            <div>{myRole}</div>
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

export default ProjectDone;
