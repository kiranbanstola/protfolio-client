import PageView from "../../components/pageView/PageView";
import AboutMeSection from "../../components/section/AboutMeSection";
import WorkExpereinceSection from "../../components/section/WorkExperienceSection";
import ThinksILikeSection from "../../components/section/ThinksILikeSection";
import AchievementSection from "../../components/section/AchievementSection";
// import TechStackSection from "../../components/section/TechStackSection";

const AboutMePage = () => {
  return (
    <PageView>
      <AboutMeSection />
      <WorkExpereinceSection />
      {/* <TechStackSection /> */}
      <ThinksILikeSection />
      {/* <AchievementSection /> */}
      {/* <ToolUsedSection /> */}
    </PageView>
  );
};

export default AboutMePage;
