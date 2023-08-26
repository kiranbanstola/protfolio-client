import React from "react";

const WorkExperience = ({
  companyLogo,
  companyLink,

  companyName,
  role,
  time,
  projects,
}) => {
  return (
    <section className="w-full p-[24px] flex flex-col card-24  gap-[16px]">
      <a
        href={companyLink}
        target="_blank"
        rel="noreferrer"
        className=" flex flex-row items-center gap-[16px] max-w-fit"
      >
        {companyLogo && (
          <img
            src={companyLogo}
            alt=""
            className="rounded-full h-[56px] w-[56px] shadow-[0_12px_35px_-8px_rgba(0,0,0,0.12)] "
          />
        )}
        <span className="heading-three">{companyName}</span>
      </a>
      <div className="flex flex-col  md:flex-row  gap-[24px]">
        <div className="flex flex-col justify-end min-w-[190px]">
          <div className="text-start heading-four text-neutral-900 ">
            {role}
          </div>
          <div className="text-start body-one text-neutral-700">{time}</div>
        </div>
        <span className="min-h-[calc(100%_-_20%)] bg-neutral-200 w-[2px] rounded-full hidden md:block "></span>
        <div className="">
          <div className="body-one text-neutral-700">
            Worked on various projects...
          </div>
          <div className="flex gap-[8px] body-one flex-col md:flex-row ">
            <span className="body-one text-neutral-700">Projects:</span>
            <span className="body-one text-neutral-800 font-avertasemibold">
              {projects}
            </span>
            {/* <span className="w-full grid grid-row sm:grid-cols-2 lg:grid-cols-4  gap-[16px] font-avertasemibold underline text-neutral-800">
              {projects.map((project, index) => (
                <span key={index} className="whitespace-nowrap">
                  <a href={project.link} target="_blank" rel="noreferrer">
                    {project.name}
                  </a>
                </span>
              ))}
            </span> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;
