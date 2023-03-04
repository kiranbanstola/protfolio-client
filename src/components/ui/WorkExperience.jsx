const WorkExperience = ({
  companyLogo,
  companyLink,
  companyName,
  position,
  jobType,
  workTime,
  workAddress,
}) => {
  return (
    <div className="flex flex-col w-full gap-[16px] card-24 p-[24px]">
      <div className="flex justify-between items-center">
        <div className="flex flex-row gap-[16px] items-center">
          <img
            src={companyLogo}
            alt=""
            className="rounded-full h-[50px] w-[50px] shadow-[0_12px_35px_-8px_rgba(0,0,0,0.12)] "
          />
          <a
            href={companyLink}
            target="_blank"
            rel="noreferrer"
            className="body-one font-psmedium text-neutral-600 "
          >
            {companyName}
          </a>
        </div>
        <div className="caption-two px-[8px] py-[4px] bg-brand-light text-brand-main rounded-full">
          {jobType}
        </div>
      </div>

      <div className="flex flex-col  justify-between">
        <div className="body-one font-psbold text-neutral-800">{position}</div>
        <div className=" body-two text-neutral-600">{workTime}</div>
      </div>
    </div>
  );
};
export default WorkExperience;
