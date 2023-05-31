import React from "react";

const ResumeExperience = ({ company, date, role, points }) => {
  return (
    <section className="mt-[48px] ">
      <div className="flex flex-col gap-[8px]">
        <p className="heading-three font-spmedium text-neutral-800">
          {company} • {role}
        </p>
        <p className="caption-one font-spregular text-neutral-600">{date}</p>
      </div>

      <ul className=" ml-[32px] mt-[16px] list-disc break-normal ">
        {points.map((point, index) => (
          <li key={index}>
            <p className="body-one text-neutral-600 flex flex-col my-[8px] ">
              {point}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ResumeExperience;
