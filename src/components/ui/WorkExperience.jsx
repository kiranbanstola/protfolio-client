const WorkExperience = ({
  companyLogo,
  companyLink,
  companyName,
  position,
  jobType,
  workTime,
}) => {
  return (
    <div className="flex flex-col min-w-[360px] gap-[24px] card-24 p-[24px]">
      <div className="flex justify-between items-center">
        <a
          href={companyLink}
          target="_blank"
          rel="noreferrer"
          className="body-one  text-neutral-600 "
        >
          <div className="flex flex-row gap-[16px] items-center">
            <img
              src={companyLogo}
              alt=""
              className="rounded-full h-[56px] w-[56px] shadow-[0_12px_35px_-8px_rgba(0,0,0,0.12)] "
            />

            {companyName}
          </div>
        </a>
        <div className="body-two px-[10px] py-[4px] bg-brand-light text-brand-main rounded-full">
          {jobType}
        </div>
      </div>

      <div className="flex flex-col  justify-between">
        <div className="heading-four text-neutral-800">{position}</div>
        <div className=" body-one text-neutral-600">{workTime}</div>
      </div>
    </div>
  );
};
export default WorkExperience;
