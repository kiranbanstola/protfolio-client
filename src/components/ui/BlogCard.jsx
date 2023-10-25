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
  buttonLabel,
}) => {
  return (
    <a href={blogLink} rel="noreferrer" target="_blank">
      <section className="flex flex-col p-[32px] gap-[24px] card-24 hoverstate">
        <span className="flex flex-col gap-[8px]">
          {showPill && <Pill text={text} color={color} />}
          <span className="heading-three text-content-primary">
            {blogTitle}
          </span>
          <span className="flex body-one text-content-tertiary gap-[8px]">
            <span>{blogDate}</span> · <span>{blogRead}</span>
          </span>
        </span>
        <span>
          <MyButton type="secondarybutton">{buttonLabel}</MyButton>
        </span>
      </section>
    </a>
  );
};

export default BlogCard;
