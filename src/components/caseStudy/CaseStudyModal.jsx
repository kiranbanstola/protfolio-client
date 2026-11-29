import { useState, useEffect, useRef } from "react";
import { Drawer } from "vaul";
import { ArrowRight, X } from "@phosphor-icons/react";
import MyButton from "../ui/MyButton";
import Detail from "../../pages/workPage/section/Detail";
import AboutProject from "../../pages/workPage/section/AboutProject";

/**
 * Full-screen case study modal.
 *
 * Layout (desktop): fixed left panel (logo, name, summary, facts) + scrolling
 * right column (intro, featured image, case study). On mobile it stacks.
 *
 * Props
 * - open / onOpenChange : controlled open state
 * - project             : the selected project (or null)
 */
const CaseStudyModal = ({ open, onOpenChange, project }) => {
  const contentRef = useRef(null); // mobile: the whole modal scrolls
  const scrollRef = useRef(null); // desktop: only the right column scrolls
  const [isLocked, setIsLocked] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Reset lock + scroll whenever a different project is shown
  useEffect(() => {
    setIsLocked(project?.isNDA || false);
    setPassword("");
    setError("");
    contentRef.current?.scrollTo({ top: 0 });
    scrollRef.current?.scrollTo({ top: 0 });
  }, [project?._id, project?.isNDA]);

  const handleOpenChange = (isOpen) => {
    onOpenChange(isOpen);
    if (!isOpen) {
      setPassword("");
      setError("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === project?.password) {
      setIsLocked(false);
    } else {
      setError("Incorrect password. Please contact for further information");
    }
  };

  const showLockScreen = project?.isNDA && isLocked;

  return (
    <Drawer.Root open={open} onOpenChange={handleOpenChange}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/10 z-40 backdrop-blur-[4px]" />
        <Drawer.Content
          ref={contentRef}
          className="fixed inset-0 z-[100] bg-[#f8f8f6] outline-none overflow-y-auto md:overflow-hidden"
        >
          <Drawer.Title className="sr-only">
            {project?.project?.title || "Case study"}
          </Drawer.Title>
          <Drawer.Description className="sr-only">
            Project case study
          </Drawer.Description>

          {/* Close */}
          <button
            type="button"
            aria-label="Close case study"
            onClick={() => handleOpenChange(false)}
            className="fixed left-5 top-5 md:left-10 md:top-10 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-neutral-200/70 text-neutral-900 backdrop-blur hover:bg-neutral-200 transition-colors"
          >
            <X size={20} weight="bold" />
          </button>

          {project &&
            (showLockScreen ? (
              <section className="w-full min-h-full px-5 flex flex-col gap-[32px] justify-center items-center">
                <span className="w-full text-center heading-one text-neutral-900">
                  Continue Reading Casestudy {project.project?.title}
                </span>
                <form
                  onSubmit={handleSubmit}
                  className="max-w-[480px] w-full flex flex-row items-center border-2 rounded-full p-2 bg-base-white hover:border-neutral-300 focus-within:bg-neutral-25 focus-within:border-neutral-600 transition ease-in-out duration-[600ms]"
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
                {error && <p className="text-red-500">{error}</p>}
              </section>
            ) : (
              <div className="md:grid md:h-full md:grid-cols-[minmax(320px,32%)_1fr]">
                {/* Left: fixed panel, anchored to the bottom on desktop */}
                <aside className="px-5 pt-28 pb-10 md:px-10 md:pt-0 md:pb-10 md:h-full md:flex md:flex-col md:justify-end">
                  <AboutProject
                    name={project.projectname}
                    project={project.project}
                    projectlink={project.projectlink}
                  />
                </aside>

                {/* Right: scrolling case study */}
                <div
                  ref={scrollRef}
                  className="relative px-5 pb-24 md:px-0 md:pr-10 md:h-full md:overflow-y-auto"
                >
                  {/* Soft blur fade where content scrolls under the top edge */}
                  <div
                    aria-hidden
                    className="pointer-events-none sticky top-0 z-10 -mb-24 hidden h-24 md:block backdrop-blur-md bg-gradient-to-b from-[#f8f8f6] to-transparent"
                    style={{
                      maskImage:
                        "linear-gradient(to bottom, black 40%, transparent)",
                      WebkitMaskImage:
                        "linear-gradient(to bottom, black 40%, transparent)",
                    }}
                  />
                  <Detail
                    project={project.project}
                    intro={project.projectintro}
                    detail={project.detail}
                  />
                </div>
              </div>
            ))}
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
};

export default CaseStudyModal;
