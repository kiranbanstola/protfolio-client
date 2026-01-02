import PageView from "../../components/pageView/PageView";
import HeroSection from "./section/HeroSection";
import ReviewSection from "./section/ReviewSection";
import SEOComponent from "../../components/seo/SEOComponent";
import ExploreSection from "./section/ExploreSection";
import AboutSection from "./section/AboutSection";
// import BlurredCanvasBackground from "../../components/BlurredCanvasBackground";

const HomePage = () => {
  return (
    <section>
      <SEOComponent
        title="Kiran Banstola | Product Designer"
        description="Kiran is a self-taught Product Designer who blends creativity & strategy to craft memorable digital experience across diverse platforms & transforms ideas from 0 → 1 with precision and innovation."
      />
      {/* <BlurredCanvasBackground /> */}
      <PageView>
        <HeroSection />
        <ReviewSection />
        <AboutSection />
        <ExploreSection />
      </PageView>
    </section>
  );
};

export default HomePage;
