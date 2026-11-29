import { useState, useEffect, useCallback } from "react";
import client from "../../../client";
import PageView from "../../../components/pageView/PageView";
import ps from "../../../assets/image/propertystack.png";
import { ProjectCard, ViewAllCard } from "./ProjectCard";
import CaseStudyModal from "../../../components/caseStudy/CaseStudyModal";
import { HIGHLIGHTED_PROJECTS_QUERY } from "../../../components/caseStudy/projectFields";

const HEADING_TEXT = "Hi, I'm Kiran Banstola";

const FADE_SLIDE_UP =
  "fadeSlideUp 1.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards";

const HeroSection = () => {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [projects, setProjects] = useState([]);
  const [animationTriggered, setAnimationTriggered] = useState(false);

  // Case study modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  // Trigger intro animation after mount
  useEffect(() => {
    const timer = setTimeout(() => setAnimationTriggered(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const fetchProjects = useCallback(async () => {
    try {
      setProjects(await client.fetch(HIGHLIGHTED_PROJECTS_QUERY));
    } catch (err) {
      console.error("Error fetching projects:", err);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const handleProjectClick = (project) => {
    setSelectedProject(project);
    setModalOpen(true);
  };

  return (
    <PageView className="flex flex-col min-h-screen items-center justify-center gap-24">
      {/* Hero top */}
      <section
        className={`transition-all flex flex-col gap-4 duration-800 max-w-[860px] text-center ${
          hoveredCard ? "blur-md" : ""
        }`}
      >
        {/* Letter-by-letter animated name */}
        <div className="display-one font-normal overflow-hidden">
          <div className="flex flex-wrap justify-center">
            {HEADING_TEXT.split("").map((char, index) => (
              <span
                key={`char-${index}`}
                className={`${
                  char === " " ? "w-2" : ""
                } inline-block transform translate-y-full opacity-0 ${
                  animationTriggered ? "animate-reveal-bottom" : ""
                }`}
                style={{ animationDelay: `${index * 0.04}s` }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </div>
        </div>

        <div
          className="tagline text-neutral-500 opacity-0"
          style={{
            animation: animationTriggered ? FADE_SLIDE_UP : "",
            animationDelay: `${HEADING_TEXT.length * 0.05 + 0.3}s`,
          }}
        >
          Designer. Currently, at
          <a
            className="text-neutral-900 relative font-bold ml-14"
            href="https://propertystack.ai/"
            target="_blank"
            rel="noreferrer"
          >
            <span className="absolute -left-11 -top-1 p-1 bg-white rounded-2xl border-2 border-neutral-100 h-fit flex w-fit">
              <img src={ps} alt="" className="h-6 inline-flex" />
            </span>
            <span>PropertyStack,</span>
          </a>{" "}
          designing experience to automate Short-Term Rentals.
        </div>
      </section>

      {/* Hero bottom */}
      <section
        className="flex flex-col gap-8 opacity-0 text-center"
        style={{
          animation: animationTriggered ? FADE_SLIDE_UP : "",
          animationDelay: `${HEADING_TEXT.length * 0.05 + 0.8}s`,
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
          {projects.map((project) => (
            <ProjectCard
              key={project._id}
              project={project}
              hoveredCard={hoveredCard}
              setHoveredCard={setHoveredCard}
              onClick={project.password ? handleProjectClick : undefined}
            />
          ))}
          <ViewAllCard
            hoveredCard={hoveredCard}
            setHoveredCard={setHoveredCard}
          />
        </div>
      </section>

      <CaseStudyModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        project={selectedProject}
      />
    </PageView>
  );
};

export default HeroSection;
