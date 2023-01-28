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
      <section className="flex flex-col p-[24px] border-[1px] border-neutral-400 bg-neutral-50 rounded-[16px] gap-[8px] transition ease-in-out delay-150 duration-300 hover:scale-105 ">
        <span className="flex gap-[8px]">
          {chiplabelList.map((item, i) => (
            <Chip key={i} chiplabel={item} />
          ))}
        </span>
        <span className="heading-2-m text-neutral-800  ">{blogTitle}</span>
        <span className="flex label-1-low text-neutral-600 gap-[8px]">
          <span>{blogDate}</span> | <span>{blogRead}</span>
        </span>
        <span className="label-1-low text-neutral-600">{blogDescription}</span>
        <span className="flex gap-[8px] w-fit items-center CTA-small text-secondary-main ">
          Continue Reading
          <IconExternalLink size={16} stroke={1.5} />
        </span>
      </section>
    </a>
  );
};

export default BlogCard;
