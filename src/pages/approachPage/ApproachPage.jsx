import PageView from "../../components/pageView/PageView";
import SectionTitle from "../../components/ui/SectionTitle";
import DesignApproachCard from "../../components/ui/DesignApproachCard";

const ApproachPage = () => {
  return (
    <PageView>
      <SectionTitle
        title="Design Approach"
        description="Using the right tools with a well structured process leads to the collaboration's success"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[48px]  ">
        <DesignApproachCard
          step="1."
          title="Brainstroming"
          description="At the start of a project, I hold a Brainstorming session and
            create a Moodboard to establish the overall direction and style."
        />
        <DesignApproachCard
          step="2."
          title="Research"
          description="I will do Research to understand the needs and preferences
          of the target audience, and to identify  pain points."
        />
        <DesignApproachCard
          step="3."
          title="Prototype"
          description="Turning the research into a solution thats will meet your goals and will be efficient for your users."
        />
        <DesignApproachCard
          step="4."
          title="Design"
          description="Combining the form and the function to make sure your user have a delightful experience."
        />
        <DesignApproachCard
          step="5."
          title="Developer Handoff"
          description="Finally, I will also attach handoff which will
          contain the user flow and style guide that will helping developer at development."
        />
      </div>
    </PageView>
  );
};

export default ApproachPage;
