import AboutMeSection from "../../components/section/AboutMeSection";
import ToolUsedSection from "../../components/section/ToolUsedSection";
import WorkExpereinceSection from "../../components/section/WorkExperienceSection";
const AboutMePage = () => {
  return (
    <div className=" max-w-[1040px] mx-auto">
      <AboutMeSection />
      <WorkExpereinceSection />
      <ToolUsedSection />
    </div>
  );
};

export default AboutMePage;
