import PageView from "../../components/pageView/PageView";
import BlogCard from "../../components/ui/BlogCard";

const BlogPage = () => {
  return (
    <PageView>
      <div className="text-left py-[64px]  ">
        <span className="text-brand-main caption-one ">Blog.</span>
        <br />
        <span className="flex gap-[16px] heading-one text-neutal-800">
          Read My Blogs
        </span>
        <div className=" text-center md:text-left  justify-start body-one text-neutral-600">
          Exploring and sharing my thoughts, insights, and tutorials on design,
          development, case studies, and personal experiences through writing.
        </div>
      </div>
      <div className="grid grid-rows gap-[48px]">
        <BlogCard
          // blogLink="https://medium.com/@kiranbanstola/building-a-strong-brand-identity-with-a-design-system-51a72e40ca05"
          chiplabelList={["ChatGPT"]}
          blogTitle="Unleashing the Potential of ChatGPT in Your UI/UX Design Workflow"
          blogDate="Coming Soon..."
          // blogRead="3 min Read"
          // blogDescription="Design system as the name tells, it is the set of components and pattern that is used to maintain the system design consistency."
        />
        <BlogCard
          blogLink="https://medium.com/@kiranbanstola/building-a-strong-brand-identity-with-a-design-system-51a72e40ca05"
          chiplabelList={["Design System"]}
          blogTitle="Building a Strong Brand Identity with a Design System"
          blogDate="31 Dec, 2022"
          blogRead="3 min Read"
          blogDescription="Design system as the name tells, it is the set of components and pattern that is used to maintain the system design consistency."
        />
      </div>
    </PageView>
  );
};

export default BlogPage;
