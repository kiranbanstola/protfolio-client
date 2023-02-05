import { IconTags } from "@tabler/icons";

const WorkDone = ({
  imageUrl,
  alt,
  projectName,
  workList,
  projectDescription,
  projectLink,
}) => {
  return (
    <a href={projectLink} target="_blank" rel="noreferrer">
      <div className="flex flex-col md:flex-row gap-[8px] card-24 hoverstate">
        <img
          src={imageUrl}
          alt={alt}
          className=" w-[100%] md:w-[50%] aspect-[25/16] "
        />
        <span className="flex flex-col gap-[8px] mt-[16px]">
          <p className="text-neutral-800 heading-two">{projectName}</p>
          <p className="text-neutral-700 caption-two flex gap-[4px] items-center">
            <IconTags size={16} /> {workList}
          </p>
          <p className="text-neutral-600 body-two">{projectDescription}</p>
        </span>
      </div>
    </a>
  );
};

export default WorkDone;
