import MyButton from "./MyButton";

const WorkDone = ({
  projectLogo,
  logoalt,
  projectName,
  workList,
  projectImage,
  projectImagealt,
  projectDescription,
  projectLink,
  buttonlabel,
}) => {
  return (
    <a href={projectLink} target="_blank" rel="noreferrer">
      <div className="flex flex-col md:flex-row gap-[8px] card-24 hoverstate md:items-center ">
        <div className="flex flex-col p-[24px] gap-[24px]">
          <img
            src={projectLogo}
            alt={logoalt}
            className="max-h-[32px] object-contain object-left"
          ></img>
          <p className="text-neutral-800 heading-two">{projectName}</p>
          <p className="text-neutral-600 body-three">{workList}</p>
          <p className="text-neutral-600 body-two">{projectDescription}</p>
          <span>
            <MyButton type="secondarybutton">{buttonlabel}</MyButton>
          </span>
        </div>
        <img
          src={projectImage}
          alt={projectImagealt}
          className=" max-w-[768px] md:max-w-[480px]  aspect-[32/25] "
        />
      </div>
    </a>
  );
};

export default WorkDone;
