import PageView from "../../components/pageView/PageView";
import AboutMeSection from "./section/AboutMeSection";
import WorkExpereinceSection from "./section/WorkExperienceSection";
// import ThinksILikeSection from "./section/ThinksILikeSection";
import AchievementSection from "./section/AchievementSection";
// import NowSection from "./section/NowSection";

const AboutMePage = () => {
  return (
    <PageView>
      <AboutMeSection />
      <WorkExpereinceSection />
      {/* <NowSection /> */}
      {/* <ThinksILikeSection /> */}
      <AchievementSection />
    </PageView>
  );
};

export default AboutMePage;
