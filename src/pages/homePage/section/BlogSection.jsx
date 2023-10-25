import { useNavigate } from "react-router-dom";

import BlogCard from "../../../components/ui/BlogCard";
import MyButton from "../../../components/ui/MyButton";
import SectionTitle from "../../../components/ui/SectionTitle";

const BlogSection = () => {
  const navigate = useNavigate();
  return (
    <section className=" w-full  my-[120px] ">
      <SectionTitle
        title="Recent Blog"
        description="Exploring and sharing my thoughts, insights, and tutorials on design,
      development, case studies, and personal experiences through writing."
      />
      <div className="grid grid-rows gap-[48px]">
        <BlogCard
          blogLink="https://kiranbanstola.medium.com/enhancing-ui-ux-design-with-story-scenarios-and-user-9ce02085ccf2"
          showPill={true}
          text="Storytelling"
          color="neutral"
          blogTitle="Enhancing UI/UX Design with Story Scenarios"
          blogDate="July 29, 2023"
          blogRead="2 min Read"
          blogDescription="Discover how incorporating story scenarios and consulting with users can take your UI/UX design to the next level."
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
          blogDescription="Design system as the name tells, it is the set of components and pattern that is used to maintain the system design consistency."
          buttonLabel="Read full Article"
        />
      </div>

      <div className=" flex justify-center mt-[48px]">
        <MyButton type="primarybutton" onClick={() => navigate("/blogs")}>
          Explore More blogs...
        </MyButton>
      </div>
    </section>
  );
};

export default BlogSection;
