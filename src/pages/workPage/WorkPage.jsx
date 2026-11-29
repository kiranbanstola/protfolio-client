import React, { useEffect, useState } from "react";
import client from "../../client.js";
import PageView from "../../components/pageView/PageView.jsx";
import SectionTitle from "../../components/ui/SectionTitle.jsx";
import FeaturedWork from "../../components/ui/card/FeaturedWork.jsx";
import CaseStudyCardSkeleton from "../../components/skeletonLoading/CaseStudyCardSkeleton.jsx";
import SEOComponent from "../../components/seo/SEOComponent.jsx";
import CaseStudyModal from "../../components/caseStudy/CaseStudyModal.jsx";
import { ALL_PROJECTS_QUERY } from "../../components/caseStudy/projectFields.js";

const WorkPage = () => {
  const [allProjects, setAllProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // Case study modal
  const [open, setOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    client
      .fetch(ALL_PROJECTS_QUERY)
      .then((data) => {
        setAllProjects(data);
        setLoading(false);
      })
      .catch(console.error);
  }, []);

  // NDA projects open in the modal; others go to their external link
  const handleProjectClick = (project) => {
    if (project.isNDA) {
      setSelectedProject(project);
      setOpen(true);
    } else if (project.projectlink?.wlink) {
      window.open(project.projectlink.wlink, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <PageView>
      <SEOComponent
        title="Design by Kiran Banstola"
        description="During my work experience, I had the opportunity to work with small and large groups of people, where I learnt many things from the bottom up."
      />

      <SectionTitle title="Project I have Done" />

      {loading ? (
        <section className="flex flex-col gap-6">
          <CaseStudyCardSkeleton />
          <span className="opacity-70">
            <CaseStudyCardSkeleton />
          </span>
          <span className="opacity-50">
            <CaseStudyCardSkeleton />
          </span>
        </section>
      ) : (
        <section className="flex flex-col gap-8">
          {allProjects.map((project) => (
            <div
              key={project._id}
              className="hover:cursor-pointer"
              onClick={() => handleProjectClick(project)}
            >
              {project.isNDA ? (
                <FeaturedWork post={project} />
              ) : (
                <a
                  href={project?.projectlink?.wlink}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                >
                  <FeaturedWork post={project} />
                </a>
              )}
            </div>
          ))}
        </section>
      )}

      <CaseStudyModal
        open={open}
        onOpenChange={setOpen}
        project={selectedProject}
      />
    </PageView>
  );
};

export default WorkPage;
