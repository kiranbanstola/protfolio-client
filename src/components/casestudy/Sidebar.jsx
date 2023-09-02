import React, { useState, useEffect } from "react";

const Sidebar = ({ casestudyDetails }) => {
  const [activeSection, setActiveSection] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;

      // Define the sections and their corresponding IDs
      const sections = [
        { name: "About Project", id: "about" },
        { name: "Problem", id: "problem" },
        { name: "Goal", id: "goal" },
        { name: "Solution", id: "solution" },
        { name: "Research", id: "research" },
        { name: "Challenge", id: "challenge" },
        { name: "Wireframe", id: "wireframe" },
        { name: "Usability Study", id: "usability" },
        { name: "Mockups", id: "mockups" },
        { name: "Accessibility", id: "accessibility" },
        { name: "Conclusion", id: "conclusion" },
      ];

      // Find the active section based on scroll position
      let newActiveSection = null;

      for (const section of sections) {
        const sectionElement = document.getElementById(section.id);
        if (sectionElement) {
          const sectionTop = sectionElement.offsetTop;
          const sectionBottom = sectionTop + sectionElement.clientHeight;

          if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            newActiveSection = section.name;
          }
        }
      }

      setActiveSection(newActiveSection);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleSectionClick = (sectionId) => {
    const sectionElement = document.getElementById(sectionId);
    if (sectionElement) {
      sectionElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="sticky top-0 h-screen overflow-y-auto">
      <nav>
        <ul>
          {activeSection && (
            <li key={activeSection}>
              <button
                onClick={() => handleSectionClick(activeSection)}
                className="active"
              >
                {activeSection}
              </button>
            </li>
          )}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
