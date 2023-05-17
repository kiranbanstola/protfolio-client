import PageView from "../../components/pageView/PageView";
import AboutMeSection from "../../components/section/AboutMeSection";
import WorkExpereinceSection from "../../components/section/WorkExperienceSection";
import ThinksILikeSection from "../../components/section/ThinksILikeSection";
// import TechStackSection from "../../components/section/TechStackSection";

const AboutMePage = () => {
  return (
    <PageView>
      <AboutMeSection />
      <WorkExpereinceSection />
      {/* <TechStackSection /> */}
      <ThinksILikeSection />
      {/* <ToolUsedSection /> */}
    </PageView>
  );
};

export default AboutMePage;
