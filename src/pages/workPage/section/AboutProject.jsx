import { IconExternalLink } from "@tabler/icons-react";
import ImageViewer from "../../../components/ui/ImageViewer";

const AboutProject = ({
  projectName,
  projectTime,
  projectDescription,
  projectLink,
  role,
  tool,
  responsibility,
  src,
}) => {
  return (
    <div className="flex flex-col gap-[48px] ">
      {/* Heading with name Time and Link */}
      <div className="flex flex-row justify-between items-center">
        <div className="flex flex-col">
          <span className="heading-one  text-neutral-800 flex flex-col">
            {projectName}
          </span>
          <span className="body-one text-neutral-600">{projectTime}</span>
        </div>
        <a
          href={projectLink}
          className="p-[16px] bg-neutral-100 text-neutral-800 hover:text-neutral-600 rounded-full"
        >
          <IconExternalLink size={24} />
        </a>
      </div>
      {/* Overview, Roles, Tools, Responsibility */}
      <div className="flex flex-col w-full md:flex-row justify-between gap-[48px] ">
        <div className="gap-[8px] flex flex-col w-full md:w-1/2 ">
          <div className="heading-four text-neutral-800">Overview</div>
          <div className="body-one text-neutral-600">{projectDescription}</div>
        </div>
        <div className="flex flex-row w-full md:w-1/2 gap-[16px] justify-between">
          <div className="flex flex-col gap-[16px] w-full ">
            {/* Roles Section  */}
            <div className="gap-[8px] flex flex-col">
              <div className="heading-four text-neutral-800">Roles</div>
              {role.map((roleItem, index) => (
                <div
                  key={`role-${index}`}
                  className="body-one text-neutral-600"
                >
                  {roleItem}
                </div>
              ))}
            </div>
            {/* Tools Used Section */}
            <div className="gap-[8px] flex flex-col">
              <div className="heading-four text-neutral-800">Tools</div>
              {tool.map((toolItem, index) => (
                <div
                  key={`tool-${index}`}
                  className="body-one text-neutral-600"
                >
                  {toolItem}
                </div>
              ))}
            </div>
          </div>
          {/* Responsibility Section */}
          <div className="flex flex-col gap-[8px]  w-full">
            <div className="heading-four text-neutral-800">Responsibility</div>
            {responsibility.map((responsibilityItem, index) => (
              <div
                key={`responsibility-${index}`}
                className="body-one text-neutral-600"
              >
                {responsibilityItem}
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Intro Image */}
      <div className="w-full ">
        <ImageViewer src={src} />
      </div>
    </div>
  );
};

export default AboutProject;
