import PageView from "../../components/pageView/PageView";
import HeroSection from "./section/HeroSection";
import MessageSection from "./section/MessageSection";
import BlogSection from "./section/BlogSection";
import ReviewSection from "./section/ReviewSection";
import ImageScroll from "../../components/ui/ImageScroll";

import image from "../../assets/image/image.png";
import image1 from "../../assets/image/work/booklifter.png";
import image2 from "../../assets/image/work/edgetracker.png";
import image3 from "../../assets/image/work/everestbuzz.png";
import image4 from "../../assets/image/work/homestay.png";
import image5 from "../../assets/image/work/meropadhai.png";
import image6 from "../../assets/image/work/restroX.png";
import image7 from "../../assets/image/work/trippybug.png";
import image8 from "../../assets/image/work/booklifter.png";
import image9 from "../../assets/image/work/edgetracker.png";
import image10 from "../../assets/image/work/everestbuzz.png";
import image11 from "../../assets/image/work/homestay.png";
import image12 from "../../assets/image/work/meropadhai.png";
import image13 from "../../assets/image/work/restroX.png";
import image14 from "../../assets/image/work/trippybug.png";
import SEOComponent from "../../components/seo/SEOComponent";

const HomePage = () => {
  const imagesLeft = [
    image1,
    image2,
    image3,
    image4,
    image5,
    image6,
    image7,
    image8,
    image9,
    image10,
    image11,
    image12,
    image13,
    image14,
  ];
  const imagesRight = [
    image1,
    image2,
    image3,
    image4,
    image5,
    image6,
    image7,
    image8,
    image9,
    image10,
    image11,
    image12,
    image13,
    image14,
  ];

  return (
    <div className="my-[120px] ">
      <SEOComponent
        title="Kiran Banstola | Product Designer"
        description="I've been crafting digital experiences that delight users for over 2 years now. Eager to take on new challenges and expand my skills. I love tackling complex design problems and applying creative solutions."
        meta={[
          // Facebook
          {
            name: "og:title",
            content: "Kiran Banstola | Product Designer",
          },
          {
            name: "og:description",
            content:
              "I've been crafting digital experiences that delight users for over 2 years now. Eager to take on new challenges and expand my skills. I love tackling complex design problems and applying creative solutions.",
          },
          // Twitter
          {
            name: "twitter:card",
            content: "summary_large_image",
          },
          {
            name: "twitter:title",
            content: "Kiran Banstola | Product Designer",
          },
          {
            name: "twitter:description",
            content:
              "I've been crafting digital experiences that delight users for over 2 years now. Eager to take on new challenges and expand my skills. I love tackling complex design problems and applying creative solutions.",
          },
          {
            name: "twitter:site",
            content: "@kiranbanstola",
          },
          {
            name: "og:title",
            content: "Kiran Banstola | Product Designer",
          },
          {
            name: "og:description",
            content:
              "I've been crafting digital experiences that delight users for over 2 years now. Eager to take on new challenges and expand my skills. I love tackling complex design problems and applying creative solutions.",
          },
          {
            name: "og:image",
            content:
              "https://www.kiranbanstola.com/static/media/image.0125dd0d54dbcbdbaf34.png",
          },
          {
            name: "og:url",
            content: "https://www.kiranbanstola.com",
          },
          {
            name: "og:site_name",
            content: "Kiran Banstola | Product Designer",
          },
          {
            name: "og:type",
            content: "website",
          },
        ]}
        key="ui/ux designer, product designer, web designer, app designer, freelance designer, design portfolio, case studies, about, skills, experience, services, work, projects, contact, hire, kathmandu, nepal, pokhara, ui/ux design, ux design, ui design, web design, app design, product design, responsive design, mobile design, web development, front-end development, back-end development, programming, user experience, user interface, usability, interaction design, information architecture, user research, wireframing, prototyping, testing, iteration, accessibility, design systems, branding, visual identity, style guides, logos, marketing, advertising, social media, analytics, seo, digital marketing, ideation, creativity, innovation, problem solving, collaboration, communication, interpersonal, teamwork, leadership, time management, adaptability, resume, cv, career, jobs, hiring, opportunities, apply, get hired, product designer, startup, tech company, travel, booking, training, affiliate, admin, lms, design system, consistency, development, end-to-end, launch, optimize, business goals, collaboration, iterative testing, cross-platform, streamlined, share stories, revamp, website, high-converting, address needs, maintain, extend, ease development, redesign, improve ux, increase conversions, engaging, intuitive, trip planning, trading, track trades, market data, ground up, science, technology, enterprise design thinking, ibm, google ux certificate, coursera, adobe xd, udemy, design system, developer handoff, interface design, mobile app design, prototyping, user experience design, web design, wireframing, affinity diagram, competitive analysis, customer journey map, design thinking, information architecture, sitemap, storytelling, usability testing, user flows, user interview, user persona, figma, figjam, miro, adobe xd, notion, clickup, trello, hotjar, slack, html, css, react, sanity, computer science, bachelor degree, certification, skills, awards"
      />
      <PageView>
        <img src={image} alt="" />
        <HeroSection />
        <MessageSection />
      </PageView>
      <ImageScroll imagesLeft={imagesLeft} imagesRight={imagesRight} />
      <PageView>
        <ReviewSection />
        <BlogSection />
      </PageView>
    </div>
  );
};

export default HomePage;
