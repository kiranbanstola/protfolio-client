import PageView from "../../components/pageView/PageView";
import AboutMeSection from "../../components/section/AboutMeSection";
import WorkExpereinceSection from "../../components/section/WorkExperienceSection";
import ThinksILikeSection from "../../components/section/ThinksILikeSection";

const AboutMePage = () => {
  return (
    <PageView>
      <AboutMeSection />
      <WorkExpereinceSection />
      <ThinksILikeSection />
      {/* <ToolUsedSection /> */}
    </PageView>
  );
};

export default AboutMePage;
