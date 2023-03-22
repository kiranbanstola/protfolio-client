import cn from "classnames";

function getClassName(type) {
  switch (type) {
    case "primarybutton":
      return "cta-btn";

    case "borderbutton":
      return "border-btn";

    case "ghostbutton":
      return "ghost-btn";

    case "textbutton":
      return "text-btn";

    default:
      return "";
  }
}

const MyButton = ({
  type = "primarybutton",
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

export default MyButton;
