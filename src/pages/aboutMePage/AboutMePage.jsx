import PageView from "../../components/pageView/PageView";
import AboutMeSection from "./section/AboutMeSection";
// import WorkExpereinceSection from "./section/WorkExperienceSection";
import SEOComponent from "../../components/seo/SEOComponent";
import seoData from "../../components/seo/seoData";

const AboutMePage = () => {
  return (
    <PageView>
      <SEOComponent page={seoData.about} />

      <AboutMeSection />
      {/* <WorkExpereinceSection /> */}
    </PageView>
  );
};

export default AboutMePage;
