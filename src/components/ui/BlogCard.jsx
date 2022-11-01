import { IconExternalLink } from "@tabler/icons";
import Chip from "./Chip";

const BlogCard = ({
  blogLink,
  chiplabelList = [],
  blogTitle,
  blogDate,
  blogRead,
  blogDescription,
}) => {
  return (
    <a href={blogLink} rel="noreferrer" target="_blank">
      <section className="flex flex-col p-[24px] border-[1px] border-neutral-300 rounded-[16px] gap-[16px] transition ease-in-out delay-150 duration-300 hover:scale-105">
        <div className="flex gap-[8px]">
          {chiplabelList.map((item, i) => (
            <Chip key={i} chiplabel={item} />
          ))}
        </div>
        <p className="heading-2-m text-secondary-main hover:text-secondary-dark">
          {blogTitle}
        </p>
        <span className="flex label-1-low text-neutral-600 gap-[8px]">
          <span>{blogDate}</span> | <span>{blogRead}</span>
        </span>
        <p className="label-1-low text-neutral-600">{blogDescription}</p>
        <span className="flex gap-[8px] w-fit items-center CTA-small hover:text-secondary-main ">
          <IconExternalLink size={16} stroke={1.5} />
          Continue Reading
        </span>
      </section>
    </a>
  );
};

export default BlogCard;
