import PageView from "../../components/pageView/PageView";
import AboutMeSection from "./section/AboutMeSection";
// import WorkExpereinceSection from "./section/WorkExperienceSection";
import SEOComponent from "../../components/seo/SEOComponent";

const AboutMePage = () => {
  return (
    <PageView>
      <SEOComponent
        title="About Kiran Banstola"
        description="Based in Nepal. I've been crafting digital experiences that delight users for over 2 years now. Eager to take on new challenges and expand my skills."
        meta={[
          // Extra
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
            content: "https://www.kiranbanstola.com/about",
          },
          {
            name: "twitter:url",
            content: "https://www.kiranbanstola.com/about",
          },
          // Title
          {
            name: "og:title",
            content: "About Me - Kiran Banstola",
          },
          {
            name: "twitter:title",
            content: "About Me - Kiran Banstola",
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

          // Image
        ]}
      />
      <AboutMeSection />
      {/* <WorkExpereinceSection /> */}
    </PageView>
  );
};

export default AboutMePage;
