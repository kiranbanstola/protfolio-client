import Pill from "../Pill";

const BlogCard = ({ blog, imgalt }) => {
  return (
    <a href={blog.link} rel="noreferrer" target="_blank">
      <section className="flex flex-col rounded-[24px] overflow-hidden hoverstate gap-2 mb-[48px]">
        <img src={blog.image.asset.url} alt={imgalt} className="w-full " />
        <div className=" flex flex-col gap-[8px] p-[16px]">
          <Pill text={blog.tag} />
          <span className="heading-two text-charcoal_grey-900">
            {blog.name}
          </span>
          <span className="tagline text-charcoal_grey-600 truncate-[3]">
            {blog.intro}
          </span>
          <span className="flex body-one text-charcoal_grey-600 gap-[8px]">
            <span>{blog.publishedDate}</span> · <span>{blog.readTime}</span>
          </span>
        </div>
      </section>
    </a>
  );
};

export default BlogCard;
