import PageView from "../../components/pageView/PageView";
import SectionTitle from "../../components/ui/SectionTitle";
import DesignProcessCard from "../../components/ui/DesignProcessCard";

const ProcessPage = () => {
  return (
    <PageView>
      <SectionTitle
        title="Design Process"
        description="Using the right tools with a well structured process leads to the collaboration's success"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[48px]  ">
        <DesignProcessCard
          step="1."
          title="Brainstroming"
          description="At the start of a project, I hold a Brainstorming session and
            create a Moodboard to establish the overall direction and style."
        />
        <DesignProcessCard
          step="2."
          title="Research"
          description="I will do Research to understand the needs and preferences
          of the target audience, and to identify  pain points."
        />
        <DesignProcessCard
          step="3."
          title="Prototype"
          description="Turning the research into a solution thats will meet your goals and will be efficient for your users."
        />
        <DesignProcessCard
          step="4."
          title="Design"
          description="Combining the form and the function to make sure your user have a delightful experience."
        />
        <DesignProcessCard
          step="5."
          title="Developer Handoff"
          description="Finally, I will also attach handoff which will
          contain the user flow and style guide that will helping developer at development."
        />

        {/*  */}
      </div>
    </PageView>
  );
};

export default ProcessPage;
