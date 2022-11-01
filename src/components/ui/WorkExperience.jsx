import Chip from "./Chip";

const WorkExperience = ({
  companyLogo,
  companyLink,
  companyName,
  position,
  jobType,
  workTime,
  workAddress,
  chiplabelList = [],
}) => {
  return (
    <div className="flex w-full gap-[16px] ">
      <div className="flex flex-none items-center justify-center h-[50px] w-[50px] rounded-full bg-white shadow-sm border-[2px] border-neutral-200">
        <img src={companyLogo} alt="" />
      </div>
      <div className=" flex flex-col gap-[8px]">
        <div className="body-2-r text-neutral-600">
          <a href={companyLink} target="_blank" rel="noreferrer">
            {companyName}
          </a>
        </div>
        <div className="flex items-center gap-[8px]">
          <p className="body-1-m text-neutral-800">{position}</p>
          <p className="CTA-small px-[8px] bg-secondary-light text-secondary-main rounded-[8px]">
            {jobType}
          </p>
        </div>
        <div className="flex body-2-r text-neutral-600 gap-[4px]">
          <p>{workTime}</p>·<p>{workAddress}</p>
        </div>
        <div className="flex gap-[8px] flex-col sm:flex-row   ">
          {chiplabelList.map((item, i) => (
            <Chip key={i} chiplabel={item} />
          ))}
        </div>
      </div>
    </div>
  );
};
export default WorkExperience;
