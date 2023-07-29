import MyButton from "./MyButton";
import Pill from "./Pill";

const BlogCard = ({
  blogLink,
  showPill,
  text,
  color,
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
          {showPill && <Pill text={text} color={color} />}
        </span>
        <span className="heading-two text-neutral-800  ">{blogTitle}</span>
        <span className="flex body-two text-neutral-600 gap-[8px]">
          <span>{blogDate}</span> · <span>{blogRead}</span>
        </span>
        <span className="body-one text-neutral-600">{blogDescription}</span>
        <span>
          <MyButton type="secondarybutton">{buttonLabel}</MyButton>
        </span>
      </section>
    </a>
  );
};

export default BlogCard;
