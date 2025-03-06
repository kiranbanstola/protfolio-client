import { useNavigate } from "react-router-dom";
import cn from "classnames";

function getClassName(type) {
  switch (type) {
    case "ctabutton":
      return "cta-btn";

    case "primarybutton":
      return "primary-btn";

    case "secondarybutton":
      return "secondary-btn";

    case "disablebutton":
      return "disable-btn";

    default:
      return "";
  }
}

const MyButton = ({
  type = "ctabutton",
  icon = null,
  link,
  text,
  children,
  className = "flex gap-2 justify-center  items-center flex-nowrap whitespace-nowrap  transition ease-in-out duration-[300ms] hover:scale-105  ",
  ...others
}) => {
  const navigate = useNavigate();
  const handleClick = () => {
    if (link) {
      if (link.startsWith("http")) {
        window.open(link, "_blank", "noopener,noreferrer"); // External link
      } else if (link.startsWith("mailto:")) {
        window.location.href = link; // Email link
      } else {
        navigate(link); // Internal route
      }
    }
  };

  const btnClassName = getClassName(type);

  return (
    <button
      onClick={handleClick}
      className={cn(btnClassName, className, {
        "": icon,
      })}
      {...others}
    >
      {text}
      {children}
      {icon}
    </button>
  );
};

export default MyButton;
