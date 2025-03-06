import PageView from "../../components/pageView/PageView";
import AboutMeSection from "./section/AboutMeSection";
// import WorkExpereinceSection from "./section/WorkExperienceSection";
import SEOComponent from "../../components/seo/SEOComponent";

const AboutMePage = () => {
  return (
    <PageView>
      <SEOComponent
        title="About - Kiran Banstola"
        description="Kiran is a self-taught Product Designer who blends creativity & strategy to craft memorable digital experience across diverse platforms & transforms ideas from 0 → 1 with precision and innovation."
      />

      <AboutMeSection />
      {/* <WorkExpereinceSection /> */}
    </PageView>
  );
};

export default AboutMePage;
