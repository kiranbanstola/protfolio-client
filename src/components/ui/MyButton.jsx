import cn from "classnames";

function getClassName(type) {
  switch (type) {
    case "ctabutton":
      return "cta-btn";

    case "primarybutton":
      return "primary-btn";

    case "secondarybutton":
      return "secondary-btn";

    case "tertiarybutton":
      return "tertiary-btn";

    case "disablebutton":
      return "disable-btn";

    default:
      return "";
  }
}

const MyButton = ({
  type = "ctabutton",
  icon = null,
  children,
  className = "flex gap-[8px] justify-center  items-center flex-nowrap whitespace-nowrap ",
  ...others
}) => {
  const btnClassName = getClassName(type);

  return (
    <button
      className={cn(btnClassName, className, {
        "": icon,
      })}
      {...others}
    >
      {children}
      {icon}
    </button>
  );
};

export default MyButton;
