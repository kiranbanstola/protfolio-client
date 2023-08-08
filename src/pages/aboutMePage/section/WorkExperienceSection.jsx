import WorkExperience from "../../../components/ui/WorkExperience";
import blacktech from "../../../assets/image/about/experienceCompany/blacktech.png";
import clinchtech from "../../../assets/image/about/experienceCompany/clinchtech.png";
import upwork from "../../../assets/image/about/experienceCompany/upwork.png";
import SectionTitle from "../../../components/ui/SectionTitle";
import "./WorkExperienceSection.css";

const WorkExpereinceSection = () => {
  return (
    <section>
      <SectionTitle
        title="Professional Experience"
        description="During my work experience, I had the opportunity to work with small
      and large groups of people, where I learnt many things from the bottom
      up."
      />

      <div className="containers w-full flex overflow-visible overflow-x-scroll gap-[24px] ">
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
          companyLogo={upwork}
          companyName="Upwork"
          position="UI/UX Designer"
          companyLink="https://www.upwork.com/freelancers/~014e14af4f0d472369"
          jobType="Freelance"
          workTime="Jan 2021 - Current"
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
      </div>
    </section>
  );
};

export default WorkExpereinceSection;
