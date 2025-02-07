import PageView from "../../components/pageView/PageView";
import HeroSection from "./section/HeroSection";
import IntroSection from "./section/IntroSection";
import ReviewSection from "./section/ReviewSection";
import SEOComponent from "../../components/seo/SEOComponent";
import seoData from "../../components/seo/seoData";
import FeaturedProjectsSection from "./section/FeaturedProjects";
// import MyProcess from "./section/MyProcess";
import FeaturedResources from "./section/FeaturedResources";
// import AchievementSection from "./section/AchievementSection";
import WebsiteShowcase from "./section/WebsiteShowcase";
import ExploreSection from "./section/ExploreSection";

// import WorkBrand from "./section/WorkBrand";

const HomePage = () => {
  return (
    <section>
      <SEOComponent page={seoData.home} />

      <HeroSection />
      <PageView>
        <IntroSection />
        <FeaturedProjectsSection />
        <ReviewSection />
        {/* <WorkBrand /> */}
        {/* <MyProcess /> */}
        <ExploreSection />
        <WebsiteShowcase />
        <FeaturedResources />
        {/* <AchievementSection /> */}
      </PageView>
    </section>
  );
};

export default HomePage;
