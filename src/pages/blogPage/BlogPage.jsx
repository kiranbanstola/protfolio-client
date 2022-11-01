import BlogCard from "../../components/ui/BlogCard";
const BlogPage = () => {
  return (
    <div className="max-w-[1040px] mx-auto">
      <div className="text-left py-[64px]  ">
        <span className="text-secondary-main label-1-low ">Blog.</span>
        <br />
        <span className="flex gap-[16px] display-2">Read My Blogs</span>
        <div className=" text-center md:text-left  justify-start body-1-r text-neutral-700">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde, tempore
          et earum natus iure delectus maxime, quis quam est maiores, corporis
          debitis! Iure at magni quis incidunt. Rem, adipisci illum.
        </div>
      </div>
      <div className="grid grid-rows md:grid-cols-2 gap-[48px]">
        <BlogCard
          blogLink="https://medium.com/@kiranbanstola/dont-forget-this-b5e51b16d197"
          chiplabelList={["UI/UX"]}
          blogTitle="Design that UI/UX Designer Forget to Design."
          blogDate="29 Oct, 2022"
          blogRead="4 min Read"
          blogDescription="Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde, tempore
          et earum natus iure delectus maxime, quis quam est maiores, corporis
          debitis! Iure at magni quis incidunt. Rem, adipisci illum."
        />
        <BlogCard
          blogLink="https://medium.com/@kiranbanstola/dont-forget-this-b5e51b16d197"
          chiplabelList={["UI/UX"]}
          blogTitle="Design that UI/UX Designer Forget to Design."
          blogDate="29 Oct, 2022"
          blogRead="4 min Read"
          blogDescription="Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde, tempore
          et earum natus iure delectus maxime, quis quam est maiores, corporis
          debitis! Iure at magni quis incidunt. Rem, adipisci illum."
        />
      </div>
    </div>
  );
};

export default BlogPage;
