const WorkDone = ({
  imageUrl,
  cardBackground,
  alt,
  projectName,
  projectWork,
  projectLink,
}) => {
  return (
    <a href={projectLink} target="_blank" rel="noreferrer">
      <div
        className="flex flex-col w-full  gap-[32px] pt-[24px] hover:scale-105 transition ease-in-out delay-150 duration-700 "
        style={{ backgroundColor: cardBackground }}
      >
        <div className="flex flex-col w-full mx-[24px]">
          <p className="text-neutral-100 heading-2-m">{projectName}</p>
          <p className="text-neutral-200">{projectWork}</p>
        </div>
        <img
          src={imageUrl}
          alt={alt}
          className=" aspect-[1.6/1] w-max-[540px]"
        />
      </div>
    </a>
  );
};

export default WorkDone;
