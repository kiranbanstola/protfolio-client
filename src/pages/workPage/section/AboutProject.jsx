import {
  AppStoreLogo,
  ArrowUpRight,
  GooglePlayLogo,
} from "@phosphor-icons/react";
import CustomPortableText from "../../../components/CustomPortableText/CustomPortableText";

const AboutProject = ({ project, projectintro, projectlink }) => {
  return (
    <section className="flex flex-col gap-8 ">
      {/* Heading and Link */}
      <div className="flex flex-row gap-6 items-center">
        <div className="display-two w-full text-neutral-900 ">
          {project.title}
        </div>

        {/* Project Link */}
        {projectlink && (
          <div className="flex flex-col md:flex-row gap-2 ">
            {projectlink.wlink && (
              <a
                href={projectlink.wlink}
                className="p-4 bg-neutral-100 text-neutral-900 cursor-pointer rounded-full hoverstate"
              >
                <ArrowUpRight size={24} weight="bold" />
              </a>
            )}
            {projectlink.alink && (
              <a
                href={projectlink.alink}
                className="p-4 bg-neutral-100 text-neutral-900 cursor-pointer rounded-full hoverstate"
              >
                <GooglePlayLogo size={24} weight="bold" />
              </a>
            )}
            {projectlink.ilink && (
              <a
                href={projectlink.ilink}
                className="p-4 bg-neutral-100 text-neutral-900 cursor-pointer rounded-full hoverstate"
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
          <CustomPortableText value={projectintro.overview} />
        </div>
      )}

      {/* Role, Duration, Team */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <span>
          <div className="sectionsubheading">Role</div>
          <div className="sectiontagline">{project.role}</div>
        </span>
        <span>
          <div className="sectionsubheading">Duration</div>
          <div className="sectiontagline">{project.duration}</div>
        </span>
        <span>
          <div className="sectionsubheading">Team</div>
          <div className="sectiontagline">{project.teamdescription}</div>
        </span>
      </div>
    </section>
  );
};

export default AboutProject;
