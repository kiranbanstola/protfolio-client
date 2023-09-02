import MyButton from "./MyButton";

const WorkDone = ({
  projectName,
  projectDescription,
  workList,
  workYear,
  projectLogo,
  projectImage,
  logoalt,
  projectImagealt,
  projectLink,
  buttontype,
  buttonlabel,
}) => {
  return (
    <a href={projectLink} target="_blank" rel="noreferrer">
      <div className="flex flex-col md:flex-row card-24 hoverstate md:items-center ">
        <div className="flex flex-col p-[24px] gap-[24px]">
          <img
            src={projectLogo}
            alt={logoalt}
            className="max-h-[40px] object-contain object-left"
          ></img>
          <div className="flex flex-col gap-[4px]">
            <p className="text-content-primary heading-two">{projectName}</p>
            <span>
              <span className="text-content-tertiary body-one">{workList}</span>{" "}
              ·{" "}
              <span className="text-content-tertiary body-one">{workYear}</span>
            </span>
          </div>
          <p className="text-content-tertiary body-one">{projectDescription}</p>
          <span>
            <MyButton type={buttontype}>{buttonlabel}</MyButton>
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
