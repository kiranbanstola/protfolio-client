import { IconExternalLink } from "@tabler/icons-react";

const ProjectInformation = ({
  projectName,
  projectDescription,
  role,
  projectTime,
  projectLink,
  toolsUsed,
  responsibility,
}) => {
  return (
    <div className="flex flex-col">
      {/* Heading with name Time and Link */}
      <div className="flex flex-row justify-between items-center">
        <div className="flex flex-col">
          <span className="heading-two  text-neutral-800 flex flex-col">
            Everest Buzz
            {projectName}
          </span>
          <span className="body-one text-neutral-600">
            Jan, 2022 - Mar, 2023
            {projectTime}
          </span>
        </div>
        <a href={projectLink}>
          <div className="p-[16px]  text-neutral-800 hover:text-neutral-600 ">
            <IconExternalLink size={24} />
          </div>
        </a>
      </div>
      <div className="flex flex-col w-full md:flex-row justify-between gap-[48px] mt-[16px]">
        <div className="body-one text-neutral-600 w-full md:w-1/2 ">
          Everestbuzz is dedicated to delivering top-notch trekking guides. Our
          mission is to provide our visitors with detailed adventurous journeys
          that will be informative and inspiring at the same time. We understand
          that trekking is more than just a physical activity; it’s a journey of
          self-discovery, a way to explore the beauty of nature, and a way to
          learn about a new culture.
          {projectDescription}
        </div>
        <div className="flex flex-row w-full md:w-1/2 gap-[16px] justify-between">
          <div className="flex flex-col gap-[16px] w-full ">
            {/* Roles Section  */}
            <div className="gap-[8px] flex flex-col">
              <div className="caption-one font-spbold text-neutral-800">
                Roles
              </div>
              <div className="body-one text-neutral-600">
                UI/UX Designer
                {role}
              </div>
            </div>
            {/* Tools Used Section */}
            <div className=" gap-[8px] flex flex-col">
              <div className="caption-one font-spbold text-neutral-800">
                Tools
              </div>
              <div className="body-one text-neutral-600">
                Figma <br />
                Notion <br />
                ClickUp <br />
                {toolsUsed}
              </div>
            </div>
          </div>
          {/* Responsibility Section */}
          <div className="flex flex-col gap-[8px]  w-full">
            <div className="caption-one font-spbold text-neutral-800">
              Responsibility
            </div>
            <div className="body-one text-neutral-600">
              UI/UX <br />
              Design System <br />
              Wireframing <br />
              Prototyping <br />
              Responsive Design <br />
              {responsibility}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectInformation;
