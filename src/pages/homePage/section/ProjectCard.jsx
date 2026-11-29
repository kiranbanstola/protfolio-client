import { memo } from "react";
import { CaretRight } from "@phosphor-icons/react";
import useMagneticCard from "./useMagneticCard";

const EASE_SPRING = "cubic-bezier(0.34, 1.56, 0.64, 1)";
const EASE_OUT = "cubic-bezier(0.33, 1, 0.68, 1)";

const cardTransform = (isHovered) => ({
  transform: isHovered
    ? "scale(1.2) translate3d(var(--translate-x), var(--translate-y), 0) rotateX(var(--rotate-x)) rotateY(var(--rotate-y))"
    : "scale(1) translate3d(0, 0, 0) rotateX(0) rotateY(0)",
  transition: `transform 0.3s ${EASE_OUT}`,
  transformStyle: "preserve-3d",
});

const labelStyle = (isHovered) => ({
  fontWeight: isHovered ? "400" : "normal",
  transition: `all 0.3s ${EASE_SPRING}`,
});

// Featured project card — opens the case study drawer via onClick
export const ProjectCard = memo(
  ({ project, hoveredCard, setHoveredCard, onClick }) => {
    const isHovered = hoveredCard === project._id;
    const { cardRef, handleMouseMove, resetPosition } = useMagneticCard();

    return (
      <div className="inline-flex items-center relative perspective-1000">
        <div
          ref={cardRef}
          className={`relative px-4 md:px-8 ${onClick ? "cursor-pointer" : "cursor-default"}
            ${hoveredCard && hoveredCard !== project._id ? "blur-lg" : ""}
            ${isHovered ? "z-20" : ""}`}
          style={cardTransform(isHovered)}
          onMouseEnter={() => setHoveredCard(project._id)}
          onMouseLeave={() => {
            setHoveredCard(null);
            resetPosition();
          }}
          onMouseMove={isHovered ? handleMouseMove : undefined}
          onClick={onClick ? () => onClick(project) : undefined}
        >
          {/* Hero image above */}
          <span
            className="absolute group flex justify-center items-center bottom-10 left-0 right-0"
            style={{
              opacity: isHovered ? 1 : 0,
              transform: isHovered
                ? "scale(1) translateY(0)"
                : "scale(0) translateY(-16px)",
              transformOrigin: "center bottom",
              transition: `all .6s ${EASE_SPRING}`,
            }}
          >
            <div className="w-80 h-24 absolute -bottom-8 herohighlight z-40" />
            {project.project?.heroImage?.asset?.url && (
              <div className="relative min-w-80 xl:min-w-[400px] 2xl:min-w-[540px]">
                <img
                  src={project.project.heroImage.asset.url}
                  alt={project.project.title}
                  loading="lazy"
                />
              </div>
            )}
          </span>

          {/* Logo + name */}
          <span className="flex flex-row justify-center items-center gap-2 text-neutral-900 relative z-10 transform-gpu">
            {project.project?.logoImage?.asset?.url && (
              <span className="flex flex-col items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-white rounded-full">
                <img
                  src={project.project.logoImage.asset.url}
                  alt="Logo"
                  className="w-8 h-8 md:w-10 md:h-10 object-contain"
                  style={{
                    transform: isHovered ? "scale(1.1)" : "scale(1)",
                    transition: `transform 0.3s ${EASE_SPRING}`,
                  }}
                  loading="lazy"
                />
              </span>
            )}
            <span className="heading-four" style={labelStyle(isHovered)}>
              {project.projectname || "Untitled Project"}
              {/* Comma separator, sits right after the name */}
              <span aria-hidden className="text-neutral-300">
                ,
              </span>
            </span>
          </span>

          {/* Case title below */}
          <span
            className="absolute flex flex-col justify-center items-center top-full left-0 right-0"
            style={{
              opacity: isHovered ? 1 : 0,
              transform: isHovered
                ? "scale(1) translateY(0)"
                : "scale(0) translateY(16px)",
              transformOrigin: "center top",
              transition: `all 0.5s ${EASE_SPRING}`,
            }}
          >
            <span className="w-80 heading-four mt-4 text-center">
              {project.project?.name}
            </span>
          </span>
        </div>
      </div>
    );
  },
);

// "View All" card — same hover behavior, links to /works
export const ViewAllCard = memo(({ hoveredCard, setHoveredCard }) => {
  const viewAllId = "view-all";
  const isHovered = hoveredCard === viewAllId;
  const { cardRef, handleMouseMove, resetPosition } = useMagneticCard();

  return (
    <div className="inline-flex items-center relative perspective-1000">
      <a
        ref={cardRef}
        href="/works"
        className={`relative cursor-pointer px-5 md:px-10
          ${hoveredCard && hoveredCard !== viewAllId ? "blur-lg" : ""}
          ${isHovered ? "z-20" : ""}`}
        style={cardTransform(isHovered)}
        onMouseEnter={() => setHoveredCard(viewAllId)}
        onMouseLeave={() => {
          setHoveredCard(null);
          resetPosition();
        }}
        onMouseMove={isHovered ? handleMouseMove : undefined}
      >
        <span className="flex flex-col justify-center items-center gap-2 text-neutral-950 relative z-10 transform-gpu">
          <span className="flex flex-col items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-white rounded-full">
            <CaretRight
              size={24}
              weight="bold"
              style={{
                transform: isHovered ? "scale(1.1)" : "scale(1)",
                transition: `transform 0.3s ${EASE_SPRING}`,
              }}
            />
          </span>
          <span className="heading-four" style={labelStyle(isHovered)}>
            View All
          </span>
        </span>
      </a>
    </div>
  );
});

export default ProjectCard;
