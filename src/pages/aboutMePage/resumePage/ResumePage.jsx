import { IconDownload } from "@tabler/icons-react";
import PageView from "../../../components/pageView/PageView";
import ResumeExperience from "../../../components/ui/ResumeExperience";

const ResumePage = () => {
  return (
    <PageView className=" flex flex-col my-[120px]  ">
      <span className="flex gap-[16px] items-center display-section text-neutral-800 mb-[56px]">
        Resume
        <div className="card-16 rounded-full  p-[12px]">
          <IconDownload />{" "}
        </div>
      </span>
      {/* Experience Section */}
      <section>
        <p className="heading-one text-neutral-800">Experience</p>

        <ResumeExperience
          company="Freelance"
          role="User Experience Designer"
          date="March 2022 - Current"
          points={["ChatGPT", "Hello"]}
        />
        <ResumeExperience
          company="Clinch Tech"
          role="User Experience Designer"
          date="November 2022 - Current"
          points={["ChatGPT", "Hello"]}
        />
        <ResumeExperience
          company="Black Tech"
          role="User Experience Designer"
          date="March 2022 - November 2022"
          points={["ChatGPT", "Hello"]}
        />
      </section>
      <hr className="text-600 my-[56px]" />
    </PageView>
  );
};

export default ResumePage;
