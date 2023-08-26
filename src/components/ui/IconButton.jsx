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

const IconButton = ({
  type = "ctabutton",
  icon = null,
  children,
  className = "",
  ...others
}) => {
  const btnClassName = getClassName(type);

  return (
    <button
      className={cn(btnClassName, className, {
        "flex gap-[4px] items-center": icon,
      })}
      {...others}
    >
      {children}
      {icon}
    </button>
  );
};

export default IconButton;
