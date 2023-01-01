import cn from "classnames";

function getClassName(type) {
  switch (type) {
    case "primary":
      return "primary-btn";

    case "primaryghost":
      return "primary-ghost";

    case "primaryborder":
      return "primary-border";

    case "secondarybtn":
      return "secondary-btn";

    case "secondaryghost":
      return "secondary-ghost";

    case "secondaryborder":
      return "secondary-border";

    case "secondarytext":
      return "secondary-text";

    default:
      return "";
  }
}

const Button = ({
  type = "primary",
  icon = null,
  children,
  className = "",
  ...others
}) => {
  const btnClassName = getClassName(type);
  console.log(btnClassName);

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

export default Button;
