import { useNavigate } from "react-router-dom";
import cn from "classnames";
import { motion } from "motion/react"; // You'll need to install framer-motion if not already installed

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
  enableShine = true, // New prop to control shine effect
  className = "flex gap-2 justify-center items-center flex-nowrap whitespace-nowrap transition ease-in-out duration-[300ms] hover:scale-105",
  ...others
}) => {
  const navigate = useNavigate();
  const handleClick = () => {
    if (link) {
      if (link.startsWith("http")) {
        window.open(link, "_blank", "noopener,noreferrer");
      } else if (link.startsWith("mailto:")) {
        window.location.href = link;
      } else {
        navigate(link);
      }
    }
  };

  const btnClassName = getClassName(type);
  const shouldShowShine = type === "ctabutton" && enableShine;

  return (
    <button
      onClick={handleClick}
      className={cn(btnClassName, className, "relative overflow-hidden", {
        "": icon,
      })}
      {...others}
    >
      {/* Shine effect - only for CTA button */}
      {shouldShowShine && (
        <motion.div
          initial={{ x: "-150%" }}
          whileHover={{
            x: "250%",
          }}
          transition={{
            duration: 0.8,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="absolute inset-0 w-full pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0) 20%, rgba(255,255,255,0.6) 50%, rgba(255,255,255,0) 80%, transparent 100%)",
          }}
        />
      )}

      {/* Button content */}
      <span className="relative z-10 flex gap-2 items-center">
        {text}
        {children}
        {icon}
      </span>
    </button>
  );
};

export default MyButton;
