import blacktech from "../../../assets/image/about/experienceCompany/blacktech.png";
import clinchtech from "../../../assets/image/about/experienceCompany/clinchtech.png";
import SectionTitle from "../../../components/ui/SectionTitle";
import WorkExperience from "../../../components/ui/WorkExperience";

const WorkExpereinceSection = () => {
  return (
    <>
      <SectionTitle
        title="Professional Experience"
        description="During my work experience, I had the opportunity to work with small
      and large groups of people, where I learnt many things from the bottom
      up."
      />

      <section className=" w-full flex flex-col gap-[24px] ">
        <WorkExperience
          companyLogo={clinchtech}
          companyLink="https://www.clinchtech.net/"
          companyName="Clinch Tech"
          role="Product Designer"
          time="Nov, 2022 - Current"
          projects="1Sys, Meropadhai, Everest Buzz, Mero Homestay"
        />
        <WorkExperience
          companyName="Freelance"
          role="UI/UX Designer"
          time="Mar, 2022 - Current"
          projects="Edge Tracker, Next Step Funded, Kamoon Creation"
        />
        <WorkExperience
          companyLogo={blacktech}
          companyLink="https://www.blacktech.com.np/"
          companyName="Black Tech."
          role="Junior UI/UX Designer"
          time="Mar, 2022 - Nov, 2022"
          projects="RestorX, Book Lifter, Trippy Bug"
        />
      </section>
    </>
  );
};

export default WorkExpereinceSection;
