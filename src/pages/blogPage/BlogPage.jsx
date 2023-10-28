import PageView from "../../components/pageView/PageView";
import SEOComponent from "../../components/seo/SEOComponent";
import BlogCard from "../../components/ui/BlogCard";
import SectionTitle from "../../components/ui/SectionTitle";

const BlogPage = () => {
  return (
    <PageView>
      <SEOComponent
        title="Blogs - Kiran Banstola"
        description="Exploring and sharing my thoughts, insights, and tutorials on design, development, case studies, and personal experiences through writing."
        meta={[
          {
            name: "og:title",
            content: "Blogs - Kiran Banstola ",
          },
          {
            name: "og:description",
            content:
              "Exploring and sharing my thoughts, insights, and tutorials on design, development, case studies, and personal experiences through writing.",
          },
          {
            name: "twitter:card",
            content: "summary",
          },
          {
            name: "twitter:title",
            content: "Blogs - Kiran Banstola ",
          },
          {
            name: "twitter:description",
            content:
              "Exploring and sharing my thoughts, insights, and tutorials on design, development, case studies, and personal experiences through writing.",
          },
          {
            name: "twitter:site",
            content: "@kiranbanstola",
          },
          {
            name: "og:title",
            content: "Blogs - Kiran Banstola ",
          },
          {
            name: "og:description",
            content:
              "Exploring and sharing my thoughts, insights, and tutorials on design, development, case studies, and personal experiences through writing.",
          },
          {
            name: "og:image",
            content:
              "https://www.kiranbanstola.com/static/media/profile.273947ac1938509ae028.webp",
          },
          {
            name: "og:url",
            content: "https://www.kiranbanstola.com/blogs",
          },
          {
            name: "og:site_name",
            content: "Blogs - Kiran Banstola ",
          },
          {
            name: "og:type",
            content: "website",
          },
        ]}
        key="ui/ux design, ui/ux designer, product design, product designer, ux design process, ux design skills, ux research, ux writing, ui design, web design, mobile app design, web app design, design systems, style guides, brand identity, visual identity, logos, typography, color palettes, design principles, interaction design, interface design, responsive design, user flows, user scenarios, user stories, user journey maps, prototyping, wireframing, sketching, usability testing, a/b testing, web development, front-end development, back-end development, case studies, portfolio, ui kits, icons, illustrations, user research, ux research, user testing, usability testing, a/b testing, qualitative research, quantitative research, interviews, focus groups, surveys, analytics, user flows, empathy maps, persona creation, competitor analysis, customer journey maps, card sorting, tree testing, clickstream analysis, heatmaps, observation studies, participatory design, diary studies, desirability testing, accessibility testing, remote user testing, in-person user testing, recruiting test participants, user research report, research findings, research insights, research methods, contextual inquiry, ethnography, field studies, research planning, research analysis, research presentation, research skills, research tools, research deliverables, research best practices"
      />
      <SectionTitle
        title="Read My Blogs"
        description="Exploring and sharing my thoughts, insights, and tutorials on design,
      development, case studies, and personal experiences through writing."
      />

      <section className="flex flex-col gap-[48px]">
        <BlogCard
          blogLink="https://kiranbanstola.medium.com/enhancing-ui-ux-design-with-story-scenarios-and-user-9ce02085ccf2"
          showPill={true}
          text="Storytelling"
          color="neutral"
          blogTitle="Enhancing UI/UX Design with Story Scenarios"
          blogDate="July 29, 2023"
          blogRead="2 min Read"
          buttonLabel="Read full Article"
        />
        <BlogCard
          blogLink="https://medium.com/@kiranbanstola/building-a-strong-brand-identity-with-a-design-system-51a72e40ca05"
          showPill={true}
          text="Design System"
          color="neutral"
          blogTitle="Building a Strong Brand Identity with a Design System"
          blogDate="31 Dec, 2022"
          blogRead="3 min Read"
          buttonLabel="Read full Article"
        />
      </section>
    </PageView>
  );
};

export default BlogPage;
