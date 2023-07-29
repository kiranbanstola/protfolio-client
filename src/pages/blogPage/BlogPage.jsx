import PageView from "../../components/pageView/PageView";
import BlogCard from "../../components/ui/BlogCard";
import SectionTitle from "../../components/ui/SectionTitle";

const BlogPage = () => {
  return (
    <PageView>
      <SectionTitle
        title="Read My Blogs"
        description="Exploring and sharing my thoughts, insights, and tutorials on design,
      development, case studies, and personal experiences through writing."
      />

      <div className="grid grid-rows gap-[48px]">
        {/* <BlogCard
          chiplabelList={["ChatGPT"]}
          blogTitle="Unleashing the Potential of ChatGPT in Your UI/UX Design Workflow"
          buttonLabel="Coming Soon"

          
        /> */}
        <BlogCard
          blogLink="https://medium.com/@kiranbanstola/building-a-strong-brand-identity-with-a-design-system-51a72e40ca05"
          showPill={true}
          text="Design System"
          color="gray"
          blogTitle="Building a Strong Brand Identity with a Design System"
          blogDate="31 Dec, 2022"
          blogRead="3 min Read"
          blogDescription="Design system as the name tells, it is the set of components and pattern that is used to maintain the system design consistency."
          buttonLabel="Read full Article"
        />
      </div>
    </PageView>
  );
};

export default BlogPage;
