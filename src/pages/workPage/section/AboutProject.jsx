import {
  AppStoreLogo,
  ArrowUpRight,
  GooglePlayLogo,
} from "@phosphor-icons/react";
import ImageViewer from "../../../components/ui/ImageViewer";
import CustomPortableText from "../../../components/CustomPortableText/CustomPortableText";

const AboutProject = ({ project, projectintro, projectlink }) => {
  return (
    <section className="flex flex-col gap-[48px] ">
      {/* Heading and Link */}
      <div className="flex flex-row gap-[24px] items-center">
        <div className="display-section w-full text-content-primary ">
          {project.title}
        </div>

        {/* Project Link */}
        {projectlink && (
          <div className="flex flex-col md:flex-row gap-[8px] ">
            {projectlink.wlink && (
              <a
                href={projectlink.wlink}
                className="p-[16px] bg-background-default text-primary-main cursor-pointer rounded-full hoverstate"
              >
                <ArrowUpRight size={24} weight="bold" />
              </a>
            )}
            {projectlink.alink && (
              <a
                href={projectlink.alink}
                className="p-[16px] bg-background-default text-primary-main cursor-pointer rounded-full hoverstate"
              >
                <GooglePlayLogo size={24} weight="bold" />
              </a>
            )}
            {projectlink.ilink && (
              <a
                href={projectlink.ilink}
                className="p-[16px] bg-background-default text-primary-main cursor-pointer rounded-full hoverstate"
              >
                <AppStoreLogo size={24} weight="bold" />
              </a>
            )}
          </div>
        )}
      </div>
      {/* Overview */}
      {projectintro && (
        <div>
          <div className="sectionheading">Overview</div>
          <div className="sectiontagline">{projectintro.overview}</div>
        </div>
      )}

      {projectintro && (
        <div>
          <div className="sectionheading">Body</div>
          <CustomPortableText value={projectintro.body} />
        </div>
      )}

      {/* Led */}
      {projectintro && <div className="sectiontagline">{projectintro.led}</div>}
      {/* Role, Duration, Team */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-[16px]">
        <span>
          <div className="sectionsubheading">Role</div>
          <div className="sectionbody">{project.role}</div>
        </span>
        <span>
          <div className="sectionsubheading">Duration</div>
          <div className="sectionbody">{project.duration}</div>
        </span>
        <span>
          <div className="sectionsubheading">Team</div>
          <div className="sectionbody">{project.teamdescription}</div>
        </span>
      </div>
      {/* Intro Image */}
      {projectintro && <ImageViewer src={projectintro.introImage.asset.url} />}
    </section>
  );
};

export default AboutProject;
