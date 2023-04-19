import { IconExternalLink } from "@tabler/icons-react";
import MyButton from "./MyButton";
import Chip from "./Chip";

const BlogCard = ({
  blogLink,
  chiplabelList = [],
  blogTitle,
  blogDate,
  blogRead,
  blogDescription,
  buttonLabel,
}) => {
  return (
    <a href={blogLink} rel="noreferrer" target="_blank">
      <section className="flex flex-col p-[32px] gap-[16px] card-24 hoverstate">
        <span className="flex gap-[8px]">
          {chiplabelList.map((item, i) => (
            <Chip key={i} chiplabel={item} />
          ))}
        </span>
        <span className="heading-three text-neutral-800  ">{blogTitle}</span>
        <span className="flex caption-two text-neutral-600 gap-[8px]">
          <span>{blogDate}</span> <span>{blogRead}</span>
        </span>
        <span className="body-two text-neutral-600">{blogDescription}</span>
        <span>
          <MyButton
            type="ghostbutton"
            icon={<IconExternalLink size={14} stroke={2} />}
          >
            {buttonLabel}
          </MyButton>
        </span>
      </section>
    </a>
  );
};

export default BlogCard;
