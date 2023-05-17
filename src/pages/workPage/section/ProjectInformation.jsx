import { IconExternalLink } from "@tabler/icons-react";

const ProjectInformation = ({
  projectName,
  projectTime,
  projectDescription,
  projectLink,
  roles,
  toolsUsed,
  responsibility,
}) => {
  return (
    <div className="flex flex-col">
      {/* Heading with name Time and Link */}
      <div className="flex flex-row justify-between items-center">
        <div className="flex flex-col">
          <span className="heading-two  text-neutral-800 flex flex-col">
            {projectName}
          </span>
          <span className="body-one text-neutral-600">{projectTime}</span>
        </div>
        <a href={projectLink}>
          <div className="p-[16px]  text-neutral-800 hover:text-neutral-600 ">
            <IconExternalLink size={24} />
          </div>
        </a>
      </div>
      <div className="flex flex-col w-full md:flex-row justify-between gap-[48px] mt-[16px]">
        <div className="body-one text-neutral-600 w-full md:w-1/2 ">
          {projectDescription}
        </div>
        <div className="flex flex-row w-full md:w-1/2 gap-[16px] justify-between">
          <div className="flex flex-col gap-[16px] w-full ">
            {/* Roles Section  */}
            <div className="gap-[8px] flex flex-col">
              <div className="caption-one font-spbold text-neutral-800">
                Roles
              </div>
              {roles.map((role) => (
                <div className="body-one text-neutral-600">{role}</div>
              ))}
            </div>
            {/* Tools Used Section */}
            <div className=" gap-[8px] flex flex-col">
              <div className="caption-one font-spbold text-neutral-800">
                Tools
              </div>
              {toolsUsed.map((tool) => (
                <div className="body-one text-neutral-600">{tool}</div>
              ))}
            </div>
          </div>
          {/* Responsibility Section */}
          <div className="flex flex-col gap-[8px]  w-full">
            <div className="caption-one font-spbold text-neutral-800">
              Responsibility
            </div>
            <div className="body-one text-neutral-600">{responsibility}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectInformation;
