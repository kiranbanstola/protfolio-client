import PageView from "../../components/pageView/PageView";
import HeroSection from "./section/HeroSection";
import MessageSection from "./section/MessageSection";
import BlogSection from "./section/BlogSection";
import ReviewSection from "./section/ReviewSection";
import ImageScroll from "../../components/ui/ImageScroll";
import SEOComponent from "../../components/seo/SEOComponent";

// import ogimage from "../../assets/image/ogimage.png";
// import image1 from "../../assets/image/work/booklifter.png";
// import image2 from "../../assets/image/work/edgetracker.png";
// import image3 from "../../assets/image/work/everestbuzz.png";
// import image4 from "../../assets/image/work/homestay.png";
// import image5 from "../../assets/image/work/meropadhai.png";
// import image6 from "../../assets/image/work/restroX.png";
// import image7 from "../../assets/image/work/trippybug.png";
// import image8 from "../../assets/image/work/booklifter.png";
// import image9 from "../../assets/image/work/edgetracker.png";
// import image10 from "../../assets/image/work/everestbuzz.png";
// import image11 from "../../assets/image/work/homestay.png";
// import image12 from "../../assets/image/work/meropadhai.png";
// import image13 from "../../assets/image/work/restroX.png";
// import image14 from "../../assets/image/work/trippybug.png";

const HomePage = () => {
  // const imagesLeft = [
  //   image1,
  //   image2,
  //   image3,
  //   image4,
  //   image5,
  //   image6,
  //   image7,
  //   image8,
  //   image9,
  //   image10,
  //   image11,
  //   image12,
  //   image13,
  //   image14,
  //   ogimage,
  // ];
  // const imagesRight = [
  //   image1,
  //   image2,
  //   image3,
  //   image4,
  //   image5,
  //   image6,
  //   image7,
  //   image8,
  //   image9,
  //   image10,
  //   image11,
  //   image12,
  //   image13,
  //   image14,
  // ];

  return (
    <div className="my-[120px] ">
      <SEOComponent
        title="Kiran Banstola | Product Designer"
        description="Crafting Digital Experiences over 2 years. Eager to take on new challenges & expand my skills to tackle complex design problems by applying creative solutions."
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
        key="ui/ux designer, product designer, web designer, app designer, freelance designer, design portfolio, case studies, about, skills, experience, services, work, projects, contact, hire, kathmandu, nepal, pokhara, ui/ux design, ux design, ui design, web design, app design, product design, responsive design, mobile design, web development, front-end development, back-end development, programming, user experience, user interface, usability, interaction design, information architecture, user research, wireframing, prototyping, testing, iteration, accessibility, design systems, branding, visual identity, style guides, logos, marketing, advertising, social media, analytics, seo, digital marketing, ideation, creativity, innovation, problem solving, collaboration, communication, interpersonal, teamwork, leadership, time management, adaptability, resume, cv, career, jobs, hiring, opportunities, apply, get hired, product designer, startup, tech company, travel, booking, training, affiliate, admin, lms, design system, consistency, development, end-to-end, launch, optimize, business goals, collaboration, iterative testing, cross-platform, streamlined, share stories, revamp, website, high-converting, address needs, maintain, extend, ease development, redesign, improve ux, increase conversions, engaging, intuitive, trip planning, trading, track trades, market data, ground up, science, technology, enterprise design thinking, ibm, google ux certificate, coursera, adobe xd, udemy, design system, developer handoff, interface design, mobile app design, prototyping, user experience design, web design, wireframing, affinity diagram, competitive analysis, customer journey map, design thinking, information architecture, sitemap, storytelling, usability testing, user flows, user interview, user persona, figma, figjam, miro, adobe xd, notion, clickup, trello, hotjar, slack, html, css, react, sanity, computer science, bachelor degree, certification, skills, awards"
      />
      <PageView>
        <HeroSection />
        <MessageSection />
      </PageView>
      {/* <ImageScroll imagesLeft={imagesLeft} imagesRight={imagesRight} /> */}
      <ImageScroll />
      <PageView>
        <ReviewSection />
        <BlogSection />
      </PageView>
    </div>
  );
};

export default HomePage;
