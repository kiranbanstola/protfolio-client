import { useState, useEffect, useCallback, memo, useRef } from "react";
import { Drawer } from "vaul";
import client from "../../../client";
import PageView from "../../../components/pageView/PageView";
import MyButton from "../../../components/ui/MyButton";
import GradBlur from "../../../components/header/GradBlur";
import { ArrowRight, CaretRight } from "@phosphor-icons/react";
import Detail from "../../workPage/section/Detail";
import AboutProject from "../../workPage/section/AboutProject";
import ps from "../../../assets/image/propertystack.png";

// Featured Project Card
const ProjectCard = memo(
  ({ project, hoveredCard, setHoveredCard, onClick }) => {
    const isHovered = hoveredCard === project._id;
    const cardRef = useRef(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [rotatePosition, setRotatePosition] = useState({ x: 0, y: 0 });

    // Handle magnetic effect with smooth animation
    const handleMouseMove = (e) => {
      if (!cardRef.current) return;

      const rect = cardRef.current.getBoundingClientRect();

      // Calculate center of the card
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Calculate distance from mouse to center (limited to 25px max for movement)
      const maxDistance = 8;
      const distanceX = Math.min(
        Math.max((e.clientX - centerX) * 0.3, -maxDistance),
        maxDistance,
      );
      const distanceY = Math.min(
        Math.max((e.clientY - centerY) * 0.3, -maxDistance),
        maxDistance,
      );

      // Calculate rotation based on mouse position relative to card
      // This creates an effect of the card "facing" the cursor
      const rotateY = ((e.clientX - centerX) / (rect.width / 2)) * 5; // Max 5 degrees
      const rotateX = -((e.clientY - centerY) / (rect.height / 2)) * 5; // Max 5 degrees

      // Use requestAnimationFrame for smoother animation
      requestAnimationFrame(() => {
        setPosition({
          x: distanceX,
          y: distanceY,
        });
        setRotatePosition({
          x: rotateX,
          y: rotateY,
        });
      });
    };

    const resetPosition = () => {
      // Smooth reset with requestAnimationFrame
      requestAnimationFrame(() => {
        setPosition({ x: 0, y: 0 });
        setRotatePosition({ x: 0, y: 0 });
      });
    };

    // Add spring-like animation with CSS variables
    useEffect(() => {
      if (!cardRef.current) return;

      cardRef.current.style.setProperty("--translate-x", `${position.x}px`);
      cardRef.current.style.setProperty("--translate-y", `${position.y}px`);
      cardRef.current.style.setProperty("--rotate-x", `${rotatePosition.x}deg`);
      cardRef.current.style.setProperty("--rotate-y", `${rotatePosition.y}deg`);
    }, [position, rotatePosition]);

    return (
      <div className="inline-flex items-center relative perspective-1000 ">
        <div
          ref={cardRef}
          className={`relative cursor-pointer px-5 md:px-10
          ${hoveredCard && hoveredCard !== project._id ? "blur-lg" : ""}
          ${isHovered ? "z-20" : ""}`}
          style={{
            transform: isHovered
              ? `scale(1.2) translate3d(var(--translate-x), var(--translate-y), 0) rotateX(var(--rotate-x)) rotateY(var(--rotate-y))`
              : "scale(1) translate3d(0, 0, 0) rotateX(0) rotateY(0)",
            transition: "transform 0.3s cubic-bezier(0.33, 1, 0.68, 1)",
            transformStyle: "preserve-3d",
          }}
          onMouseEnter={() => setHoveredCard(project._id)}
          onMouseLeave={() => {
            setHoveredCard(null);
            resetPosition();
          }}
          onMouseMove={isHovered ? handleMouseMove : null}
          onClick={() => onClick(project)}
        >
          {/* Hover image that appears above with scale animation */}
          <span
            className="absolute group flex justify-center items-center bottom-10 left-0 right-0 transition-all duration-800"
            style={{
              opacity: isHovered ? 1 : 0,
              transform: isHovered
                ? "scale(1) translateY(0)"
                : "scale(0) translateY(-16px)",
              transformOrigin: "center bottom",
              transition: "all .6s cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          >
            <div className="w-80 h-24 absolute -bottom-8 herohighlight z-40 "></div>
            {project.project?.heroImage?.asset?.url && (
              <div className="relative min-w-80  xl:min-w-[400px] 2xl:min-w-[540px]  ">
                <img
                  src={project.project.heroImage.asset.url}
                  alt={project.project.title}
                  loading="lazy"
                />
              </div>
            )}
          </span>

          {/* Project name with logo */}
          <span className="flex flex-col justify-center items-center gap-2 text-neutral-900 relative z-10 transform-gpu">
            {project.project?.logoImage?.asset?.url && (
              <span className="flex flex-col items-center justify-center w-10 h-10  md:w-12 md:h-12 bg-white rounded-full">
                <img
                  src={project.project.logoImage.asset.url}
                  alt="Logo"
                  className=" w-8 h-8  md:w-10 md:h-10  object-contain transition-all duration-800"
                  style={{
                    transform: isHovered ? "scale(1.1)" : "scale(1)",
                    transition:
                      "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
                  }}
                  loading="lazy"
                />
              </span>
            )}
            <span
              className="heading-four transition-all duration-800"
              style={{
                fontWeight: isHovered ? "400" : "normal",
                transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
            >
              {project.projectname || "Untitled Project"}
            </span>
          </span>

          {/* Hover details that appear below with scale animation */}
          <span
            className="absolute flex flex-col justify-center items-center top-full left-0 right-0 "
            style={{
              opacity: isHovered ? 1 : 0,
              transform: isHovered
                ? "scale(1) translateY(0)"
                : "scale(0) translateY(16px)",
              transformOrigin: "center top",
              transition: "all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          >
            <span className="w-80 heading-four mt-4 text-center">
              {project.project?.title}
            </span>
          </span>
        </div>
      </div>
    );
  },
);

// View All Card Component (same behavior as ProjectCard)
const ViewAllCard = memo(({ hoveredCard, setHoveredCard }) => {
  const viewAllId = "view-all";
  const isHovered = hoveredCard === viewAllId;
  const cardRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [rotatePosition, setRotatePosition] = useState({ x: 0, y: 0 });

  // Handle magnetic effect with smooth animation
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();

    // Calculate center of the card
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Calculate distance from mouse to center (limited to 8px max for movement)
    const maxDistance = 8;
    const distanceX = Math.min(
      Math.max((e.clientX - centerX) * 0.3, -maxDistance),
      maxDistance,
    );
    const distanceY = Math.min(
      Math.max((e.clientY - centerY) * 0.3, -maxDistance),
      maxDistance,
    );

    // Calculate rotation based on mouse position relative to card
    const rotateY = ((e.clientX - centerX) / (rect.width / 2)) * 5; // Max 5 degrees
    const rotateX = -((e.clientY - centerY) / (rect.height / 2)) * 5; // Max 5 degrees

    // Use requestAnimationFrame for smoother animation
    requestAnimationFrame(() => {
      setPosition({
        x: distanceX,
        y: distanceY,
      });
      setRotatePosition({
        x: rotateX,
        y: rotateY,
      });
    });
  };

  const resetPosition = () => {
    // Smooth reset with requestAnimationFrame
    requestAnimationFrame(() => {
      setPosition({ x: 0, y: 0 });
      setRotatePosition({ x: 0, y: 0 });
    });
  };

  // Add spring-like animation with CSS variables
  useEffect(() => {
    if (!cardRef.current) return;

    cardRef.current.style.setProperty("--translate-x", `${position.x}px`);
    cardRef.current.style.setProperty("--translate-y", `${position.y}px`);
    cardRef.current.style.setProperty("--rotate-x", `${rotatePosition.x}deg`);
    cardRef.current.style.setProperty("--rotate-y", `${rotatePosition.y}deg`);
  }, [position, rotatePosition]);

  return (
    <div className="inline-flex items-center relative perspective-1000">
      <a
        ref={cardRef}
        href="/works"
        className={`relative cursor-pointer px-5 md:px-10
          ${hoveredCard && hoveredCard !== viewAllId ? "blur-lg" : ""}
          ${isHovered ? "z-20" : ""}`}
        style={{
          transform: isHovered
            ? `scale(1.2) translate3d(var(--translate-x), var(--translate-y), 0) rotateX(var(--rotate-x)) rotateY(var(--rotate-y))`
            : "scale(1) translate3d(0, 0, 0) rotateX(0) rotateY(0)",
          transition: "transform 0.3s cubic-bezier(0.33, 1, 0.68, 1)",
          transformStyle: "preserve-3d",
        }}
        onMouseEnter={() => setHoveredCard(viewAllId)}
        onMouseLeave={() => {
          setHoveredCard(null);
          resetPosition();
        }}
        onMouseMove={isHovered ? handleMouseMove : null}
      >
        {/* Icon and Text */}
        <span className="flex flex-col justify-center items-center gap-2 text-neutral-950 relative z-10 transform-gpu">
          <span className="flex flex-col items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-white rounded-full">
            <CaretRight
              size={24}
              weight="bold"
              style={{
                transform: isHovered ? "scale(1.1)" : "scale(1)",
                transition: "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
            />
          </span>
          <span
            className="heading-four transition-all duration-800"
            style={{
              fontWeight: isHovered ? "400" : "normal",
              transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          >
            View All
          </span>
        </span>
      </a>
    </div>
  );
});

// Main component
const HeroSection = () => {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [previousProjects, setPreviousProjects] = useState([]);
  const [animationTriggered, setAnimationTriggered] = useState(false);

  // Drawer state
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isLocked, setIsLocked] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Trigger animation on page load
  useEffect(() => {
    const timer = setTimeout(() => setAnimationTriggered(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Utility to calculate animation delay
  const calculateDelay = (delay) => `${delay}s`;

  const fetchProjects = useCallback(async () => {
    try {
      const data = await client.fetch(
        `*[_type == "post" && highlight == true] | order(id asc) {
          _id,
          projectname,
          isNDA,
          password,
          project{
            title,
            role,
            duration,
            teamdescription,
            summary,
            logoImage { asset->{ _id, url } },
            heroImage { asset->{ _id, url } }
            
          },
          projectintro{
            overview[]{
              ...,
              _type == "block" => { ... },
              _type == "image" => { ..., asset->{ _id, url } }
            }
          },
          projectlink{
            wlink,
            alink,
            ilink
          },
          detail{
            overview[]{
              ...,
              _type == "block" => { ... },
              _type == "image" => { ..., asset->{ _id, url } }
            }
          },
          buttonlabel,
        }`,
      );
      setPreviousProjects(data);
    } catch (error) {
      console.error("Error fetching projects:", error);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const handleProjectClick = (project) => {
    setSelectedProject(project);
    setIsLocked(project.isNDA || false);
    setDrawerOpen(true);
  };

  const handleUnlock = () => {
    setIsLocked(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === selectedProject?.password) {
      handleUnlock();
    } else {
      setError("Incorrect password. Please contact for further information");
    }
  };

  // Full heading text including spaces
  const headingText = "Hi, I'm Kiran Banstola";

  return (
    <PageView className="flex flex-col min-h-screen items-center justify-center gap-24">
      {/* Hero Top Section */}
      <section
        className={`transition-all flex flex-col gap-4 duration-800 max-w-[860px] text-center ${
          hoveredCard ? "blur-md" : ""
        }`}
      >
        {/* Letter-by-letter animated name */}
        <div className="display-one font-normal overflow-hidden">
          <div className="flex flex-wrap justify-center">
            {/* Map through each character, preserving spaces */}
            {headingText.split("").map((char, index) => (
              <span
                key={`char-${index}`}
                className={`${
                  char === " " ? "w-2" : "" // Add width for spaces
                } inline-block transform translate-y-full  opacity-0 ${
                  animationTriggered ? "animate-reveal-bottom " : ""
                }`}
                style={{
                  animationDelay: `${index * 0.04}s`,
                }}
              >
                {char === " " ? "\u00A0" : char}{" "}
                {/* Use non-breaking space for space characters */}
              </span>
            ))}
          </div>
        </div>
        {/* Taglines with button-like reveal animations */}
        <div
          className="tagline text-neutral-500 opacity-0"
          style={{
            animation: animationTriggered
              ? "fadeSlideUp 1.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards"
              : "",
            animationDelay: `${headingText.length * 0.05 + 0.3}s`,
          }}
        >
          Self-taught Product Designer focused on
          <span className="text-neutral-900 font-bold">
            {" "}
            iterative improvement.{" "}
          </span>
          Currently, at{" "}
          <a
            className="text-neutral-900 relative font-bold ml-14 "
            href="https://propertystack.ai/"
            target="_blank"
            rel="noreferrer"
          >
            <span className=" absolute -left-10 -top-1 p-1 bg-white  rounded-2xl border-2 border-neutral-100  h-fit flex w-fit">
              <img src={ps} alt="" className=" h-6 inline-flex" />
            </span>
            <span>PropertyStack</span>
          </a>
          , designing the experience to Automate Short-Term Rental Management.
        </div>
      </section>

      {/* Hero Bottom Section */}
      <section
        className="flex flex-col gap-8 opacity-0  text-center"
        style={{
          animation: animationTriggered
            ? "fadeSlideUp 1.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards"
            : "",
          animationDelay: calculateDelay(headingText.length * 0.05 + 0.8, 0),
        }}
      >
        <div
          className={`transition-all flex flex-col gap-4 duration-800 tagline text-neutral-500 ${
            hoveredCard ? "blur-lg" : ""
          }`}
        >
          Worked on the projects like
        </div>

        <div className="flex flex-wrap justify-center items-center w-full">
          {previousProjects.map((project) => (
            <ProjectCard
              key={project._id}
              project={project}
              hoveredCard={hoveredCard}
              setHoveredCard={setHoveredCard}
              onClick={handleProjectClick}
            />
          ))}

          {/* View All Card with same behavior as ProjectCard */}
          <ViewAllCard
            hoveredCard={hoveredCard}
            setHoveredCard={setHoveredCard}
          />
        </div>
      </section>

      {/* Drawer Portal */}
      <Drawer.Root
        open={drawerOpen}
        onOpenChange={(isOpen) => {
          setDrawerOpen(isOpen);
          if (!isOpen) {
            setPassword("");
            setError("");
          }
        }}
      >
        <Drawer.Portal>
          <Drawer.Overlay className="fixed inset-0 bg-black/10 z-40 backdrop-blur-[4px]" />
          <Drawer.Content className="flex flex-col rounded-t-3xl bg-white h-[95%] fixed bottom-0 left-0 right-0 outline-none z-[100]">
            {/* Drawer Handle */}
            <div
              aria-hidden
              className="mx-auto w-24 h-2 flex-shrink-0 rounded-full bg-neutral-400 mt-6 mb-12"
            />

            {/* Selected Project Details */}
            {selectedProject && (
              <>
                {selectedProject.isNDA && isLocked ? (
                  <section className="w-full py-[80px] flex flex-col gap-[32px] justify-center items-center ]">
                    <span className="w-full text-center heading-one text-neutral-900">
                      Continue Reading Casestudy{" "}
                      {selectedProject.project?.title}
                    </span>
                    <div>
                      <form
                        onSubmit={handleSubmit}
                        className="max-w-[480px] flex flex-row items-center border-2 rounded-full p-2 bg-base-white hover:border-neutral-300 focus-within:bg-neutral-25 focus-within:border-neutral-600 transition ease-in-out duration-[600ms]"
                      >
                        <input
                          className="px-6 py-3 rounded-full body-one w-full focus:outline-none bg-transparent"
                          placeholder="Password to Unlock"
                          type="password"
                          value={password}
                          onChange={(e) => {
                            setPassword(e.target.value);
                            setError("");
                          }}
                        />

                        <span type="submit">
                          <MyButton
                            type="primarybutton"
                            icon={<ArrowRight size={24} />}
                          />
                        </span>
                      </form>
                    </div>
                    {error && <p className="text-red-500">{error}</p>}
                  </section>
                ) : (
                  <section className="w-full h-full overflow-y-scroll relative">
                    <div className="flex flex-col max-w-6xl mx-auto gap-10">
                      <AboutProject
                        project={selectedProject.project}
                        projectintro={selectedProject.projectintro}
                        projectlink={selectedProject.projectlink}
                      />
                      <Detail detail={selectedProject.detail} />
                    </div>
                    <div className="sticky bottom-0 left-0 right-0 z-[100] h-32">
                      <GradBlur />
                    </div>
                  </section>
                )}
              </>
            )}
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>
    </PageView>
  );
};

export default HeroSection;
