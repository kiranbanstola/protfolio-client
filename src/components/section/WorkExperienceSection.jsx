import WorkExperience from "../../components/ui/WorkExperience";

const WorkExpereinceSection = () => {
  return (
    <div>
      <div className="text-left py-[64px] ">
        <span className="text-secondary-main label-1-low ">Experience.</span>
        <p className="display-2">Professional Experience</p>
      </div>
      <div className="flex flex-col  md:flex-row items-center gap-[56px] lg:justify-between">
        <div className="text-center md:text-left justify-start body-1-r text-neutral-700">
          During my work experience, I had the opportunity to work with small
          and large groups of people, where I learnt many things from the bottom
          up.
        </div>
        <div className="flex flex-col w-full gap-[24px] ">
          <WorkExperience
            companyLogo="./image/blacktech.png"
            companyName="Black Tech."
            companyLink="https://www.blacktech.com.np/"
            position="UI/UX Designer"
            jobType="Full-Time"
            workTime="Mar 2022 - Current"
            workAddress="Pokhara, Nepal"
            chiplabelList={[
              "Design Thinking Process",
              "Documentation",
              "User Research",
            ]}
          />
          <WorkExperience
            companyLogo="./image/fiverr.png"
            companyName="Fiverr"
            position="UI/UX Designer"
            jobType="Freelance"
            workTime="Jan 2021 - Current"
            workAddress="Pokhara, Nepal"
            chiplabelList={[
              "Design Thinking Process",
              "User Research",
              "Documentation",
            ]}
          />
        </div>
      </div>
    </div>
  );
};

export default WorkExpereinceSection;
