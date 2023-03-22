import PageView from "../../components/pageView/PageView";
import AboutMeSection from "../../components/section/AboutMeSection";
import ToolUsedSection from "../../components/section/ToolUsedSection";
import WorkExpereinceSection from "../../components/section/WorkExperienceSection";
import NotDesigningSection from "../../components/section/NotDesigningSection";
// import NepalTime from "../../components/ui/NepalTime";

const AboutMePage = () => {
  return (
    <PageView>
      {/* <div></div> */}
      {/* <NepalTime /> */}
      <AboutMeSection />
      <NotDesigningSection />
      <WorkExpereinceSection />
      <ToolUsedSection />
    </PageView>
  );
};

export default AboutMePage;
