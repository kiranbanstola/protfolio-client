const ProjectDone = ({
  imageUrl,
  cardBackground,
  alt,
  projectName,
  myRole,
  linkpath,
}) => {
  return (
    <a href={linkpath} rel="noreferrer" target="_blank">
      <figure
        className="flex place-content-center h-[180px] shadow-sm  items-center "
        style={{ backgroundColor: cardBackground }}
      >
        <img src={imageUrl} alt={alt} className="object-contain  w-[150px] " />
      </figure>
      <section className="grid grid-rows content-start mt-[12px] ">
        <div className="grid grod-cols justify-between">
          <div>{projectName}</div>
          <div>{myRole}</div>
        </div>
      </section>
    </a>
  );
};

export default ProjectDone;
