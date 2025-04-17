import PageView from "../../components/pageView/PageView";
import HeroSection from "./section/HeroSection";
import IntroSection from "./section/IntroSection";
import ReviewSection from "./section/ReviewSection";
import SEOComponent from "../../components/seo/SEOComponent";
import FeaturedProjectsSection from "./section/FeaturedProjects";
// import MyProcess from "./section/MyProcess";
import FeaturedResources from "./section/FeaturedResources";
// import AchievementSection from "./section/AchievementSection";
// import WebsiteShowcase from "./section/WebsiteShowcase";
import ExploreSection from "./section/ExploreSection";

// import WorkBrand from "./section/WorkBrand";

const HomePage = () => {
  return (
    <section>
      <SEOComponent
        title="Kiran Banstola | Product Designer"
        description="Kiran is a self-taught Product Designer who blends creativity & strategy to craft memorable digital experience across diverse platforms & transforms ideas from 0 → 1 with precision and innovation."
      />

      <HeroSection />
      <PageView>
        {/* <IntroSection /> */}
        <FeaturedProjectsSection />
        <ReviewSection />
        <ExploreSection />
        {/* <FeaturedResources /> */}
        {/* <WorkBrand /> */}
        {/* <MyProcess /> */}
        {/* <WebsiteShowcase /> */}
        {/* <AchievementSection /> */}
      </PageView>
    </section>
  );
};

export default HomePage;
