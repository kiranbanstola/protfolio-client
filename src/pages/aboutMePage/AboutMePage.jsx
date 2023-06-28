import PageView from "../../components/pageView/PageView";
import AboutMeSection from "../../components/section/AboutMeSection";
// import AboutMeSection2 from "../../components/section/AboutMeSection2";
import WorkExpereinceSection from "../../components/section/WorkExperienceSection";
import ThinksILikeSection from "../../components/section/ThinksILikeSection";
// import AchievementSection from "../../components/section/AchievementSection";

const AboutMePage = () => {
  return (
    <PageView>
      <AboutMeSection />
      {/* <AboutMeSection2 /> */}
      <WorkExpereinceSection />
      <ThinksILikeSection />
      {/* <AchievementSection /> */}
      {/* <ToolUsedSection /> */}
    </PageView>
  );
};

export default AboutMePage;
