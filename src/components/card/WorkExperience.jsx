const WorkExperience = ({ companyName, position, jobType, workTime }) => {
  return (
    <div className="flex max-w-full  p-[16px] rounded-[8px] bg-neutral-200 hover:bg-brand-light justify-between items-center">
      <body-3>
        <div>{position}</div>
      </body-3>
      <div className="flex gap-[16px]">
        <body-3>{companyName}</body-3>
        <div className="px-[8px] py-[2px] rounded-[4px] bg-brand-dark text-brand-light">
          <div className="label-light text-[12px]">{jobType}</div>
        </div>
        <body-3>{workTime}</body-3>
      </div>
    </div>
  );
};
export default WorkExperience;
