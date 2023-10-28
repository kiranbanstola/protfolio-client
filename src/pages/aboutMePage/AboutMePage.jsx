import PageView from "../../components/pageView/PageView";
import AboutMeSection from "./section/AboutMeSection";
import WorkExpereinceSection from "./section/WorkExperienceSection";
import AchievementSection from "./section/AchievementSection";
import SEOComponent from "../../components/seo/SEOComponent";
// import NowSection from "./section/NowSection";

const AboutMePage = () => {
  return (
    <PageView>
      <SEOComponent
        title="About Me - Kiran Banstola"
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
          {
            name: "og:image",
            content:
              "https://www.kiranbanstola.com/static/media/ogimage.2be8aba10864bee4f744.png",
          },
          {
            name: "twitter:image",
            content:
              "https://www.kiranbanstola.com/static/media/ogimage.2be8aba10864bee4f744.png",
          },
        ]}
        key="ui/ux designer nepal, product designer nepal, ui/ux designer pokhara, product designer pokhara, ui/ux designer kathmandu, product designer kathmandu, freelance ui/ux designer nepal, freelance product designer nepal, junior ui/ux designer nepal, small business ui/ux design, startup ui/ux design, ui/ux design agency nepal, product design agency nepal, ui/ux portfolio nepal, product design portfolio nepal, ui/ux case studies nepal, product design case studies nepal, ui/ux skills, product design skills, ux writing, ux research, ux testing, ui kits, style guides, design systems, information architecture, interaction design, visual design, design thinking, ibm design thinking, coursera ux design, google ux design certificate, achievements, awards, certifications, clinchtech, blacktech, Restrox, West Valley clinics, BookLifter, RestroX, 1Sys, OneSys, Mero Padhai, Everest Buzz, LMS UI"
      />
      <AboutMeSection />
      {/* <NowSection /> */}
      <WorkExpereinceSection />
      <AchievementSection />
    </PageView>
  );
};

export default AboutMePage;
