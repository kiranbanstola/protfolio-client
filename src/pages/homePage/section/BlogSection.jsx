import { useNavigate } from "react-router-dom";

import BlogCard from "../../../components/ui/BlogCard";
import MyButton from "../../../components/ui/MyButton";

const BlogSection = () => {
  const navigate = useNavigate();
  return (
    <section className=" w-full  my-[160px] ">
      <div className="text-left pt-[64px] ">
        <span className="text-brand-main caption-one">Blogs.</span>
        <p className="heading-one text-neutral-800">Recent Blog</p>
        <span className="text-center md:text-left body-one text-neutral-600">
          Exploring and sharing my thoughts, insights, and tutorials on design,
          development, case studies, and personal experiences through writing.
        </span>
        <div className="grid grid-rows my-[48px] gap-[48px]">
          <BlogCard
            blogLink="https://medium.com/@kiranbanstola/building-a-strong-brand-identity-with-a-design-system-51a72e40ca05"
            chiplabelList={["Design System"]}
            blogTitle="Building a Strong Brand Identity with a Design System"
            blogDate="31 Dec, 2022"
            blogRead="3 min Read"
            blogDescription="Design system as the name tells, it is the set of components and pattern that is used to maintain the system design consistency."
            buttonLabel="Read full Article"
          />
        </div>
      </div>

      <div className=" flex justify-center mt-[48px]">
        <MyButton type="borderbutton" onClick={() => navigate("/blogs")}>
          Explore More blogs...
        </MyButton>
      </div>
    </section>
  );
};

export default BlogSection;
