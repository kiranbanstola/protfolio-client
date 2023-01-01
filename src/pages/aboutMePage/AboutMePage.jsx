import PageView from "../../components/pageView/PageView";
import AboutMeSection from "../../components/section/AboutMeSection";
import ToolUsedSection from "../../components/section/ToolUsedSection";
import WorkExpereinceSection from "../../components/section/WorkExperienceSection";
import NotDesigningSection from "../../components/section/NotDesigningSection";

const AboutMePage = () => {
  return (
    <PageView>
      <AboutMeSection />
      <NotDesigningSection />
      <WorkExpereinceSection />
      <ToolUsedSection />
    </PageView>
  );
};

export default AboutMePage;
