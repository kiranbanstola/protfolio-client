import PageView from "../../components/pageView/PageView";
import HeroSection from "./section/HeroSection";
import IntroSection from "./section/IntroSection";
import ReviewSection from "./section/ReviewSection";
import SEOComponent from "../../components/seo/SEOComponent";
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
      <SEOComponent
        title="Kiran Banstola | Product Designer"
        description="Crafting Digital Experiences over 2 years. Eager to take on new challenges & expand my skills to tackle complex design problems by applying creative solutions."
        meta={[
          {
            name: "twitter:domain",
            content: "kiranbanstola.com",
          },
          {
            name: "og:type",
            content: "website",
          },
          {
            name: "twitter:card",
            content: "summary_large_image",
          },
          {
            name: "twitter:site",
            content: "@kiranbanstola",
          },

          // URL
          {
            name: "og:url",
            content: "https://www.kiranbanstola.com",
          },
          {
            name: "twitter:url",
            content: "https://www.kiranbanstola.com",
          },
          // Title
          {
            name: "og:title",
            content: "Kiran Banstola | Product Designer",
          },
          {
            name: "twitter:title",
            content: "Kiran Banstola | Product Designer",
          },
          // Description
          {
            name: "og:description",
            content:
              "Crafting Digital Experiences over 2 years. Eager to take on new challenges & expand my skills to tackle complex design problems by applying creative solutions.",
          },
          {
            name: "twitter:description",
            content:
              "Crafting Digital Experiences over 2 years. Eager to take on new challenges & expand my skills to tackle complex design problems by applying creative solutions.",
          },
        ]}
      />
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
