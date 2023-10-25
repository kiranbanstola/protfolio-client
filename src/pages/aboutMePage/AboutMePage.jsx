import PageView from "../../components/pageView/PageView";
import AboutMeSection from "./section/AboutMeSection";
import WorkExpereinceSection from "./section/WorkExperienceSection";
import AchievementSection from "./section/AchievementSection";
// import NowSection from "./section/NowSection";

const AboutMePage = () => {
  return (
    <PageView>
      <AboutMeSection />
      {/* <NowSection /> */}
      <WorkExpereinceSection />
      <AchievementSection />
    </PageView>
  );
};

export default AboutMePage;
