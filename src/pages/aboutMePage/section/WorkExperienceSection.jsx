import blacktech from "../../../assets/image/about/experienceCompany/blacktech.png";
import clinchtech from "../../../assets/image/about/experienceCompany/clinchtech.png";
import SectionTitle from "../../../components/ui/SectionTitle";
import "./WorkExperienceSection.css";
import WorkExperience from "../../../components/ui/WorkExperience";

// const clinchtechProject = [
//   { name: "1System" },
//   { name: "Meropadhai", link: "https://meropadhai.com/" },
//   { name: "Everest Buzz", link: "https://everestbuzz.com/" },
//   { name: "Mero Homestay", link: "https://www.merohomestay.com/" },
// ];
// const blacktechProject = [
//   { name: "RestroX", link: "https://restrox.co/" },
//   { name: "Book Lifter", link: "https://booklifter.com/" },
//   { name: "Trippy Bug", link: "https://www.trippybug.com/" },
// ];
// const freelanceProject = [{ name: "Edge Tracker(Ongoing)" }];

const WorkExpereinceSection = () => {
  return (
    <section>
      <SectionTitle
        title="Professional Experience"
        description="During my work experience, I had the opportunity to work with small
      and large groups of people, where I learnt many things from the bottom
      up."
      />

      <div className=" w-full flex flex-col gap-[24px] ">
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
          // projects={freelanceProject}
        />
        <WorkExperience
          companyLogo={blacktech}
          companyLink="https://www.blacktech.com.np/"
          companyName="Black Tech."
          role="Junior UI/UX Designer"
          time="Mar, 2022 - Nov, 2022"
          projects="RestorX, Book Lifter, Trippy Bug"
          // projects={blacktechProject}
        />
      </div>
    </section>
  );
};

export default WorkExpereinceSection;
