import WorkExperience from "../../components/ui/WorkExperience";
import blacktech from "../../assets/image/about/experienceCompany/blacktech.png";
import clinchtech from "../../assets/image/about/experienceCompany/clinchtech.png";
import fiverr from "../../assets/image/about/experienceCompany/fiverr.png";

const WorkExpereinceSection = () => {
  return (
    <div>
      <div className="text-left py-[64px] ">
        <span className="text-brand-main label-1-low ">Experience.</span>
        <p className="display-2 text-neutral-800-">Professional Experience</p>
      </div>
      <div className="flex flex-col  md:flex-row items-center gap-[56px] lg:justify-between">
        <div className="text-center md:text-left justify-start body-1-r text-neutral-600">
          During my work experience, I had the opportunity to work with small
          and large groups of people, where I learnt many things from the bottom
          up.
        </div>
        <div className="flex flex-col w-full gap-[24px] ">
          <WorkExperience
            companyLogo={clinchtech}
            companyName="Clinch Tech"
            companyLink="https://www.clinchtech.net/"
            position="UX Designer"
            jobType="Full-Time"
            workTime="Nov 2022 - Current"
            workAddress="Pokhara, Nepal"
          />
          <WorkExperience
            companyLogo={blacktech}
            companyName="Black Tech."
            companyLink="https://www.blacktech.com.np/"
            position="UI/UX Designer"
            jobType="Full-Time"
            workTime="Mar 2022 - Nov 2022"
            workAddress="Pokhara, Nepal"
          />
          <WorkExperience
            companyLogo={fiverr}
            companyName="Fiverr"
            position="UI/UX Designer"
            jobType="Freelance"
            workTime="Jan 2021 - Current"
          />
        </div>
      </div>
    </div>
  );
};

export default WorkExpereinceSection;
