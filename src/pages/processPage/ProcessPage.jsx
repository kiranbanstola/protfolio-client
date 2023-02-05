import PageView from "../../components/pageView/PageView";
// import Card from "./Card";
// import DesignProcessCard from "../../components/ui/DesignProcessCard";

const ProcessPage = () => {
  return (
    <PageView>
      <div className="text-left py-[64px]  ">
        <span className="text-brand-main caption-one ">Design Process.</span>
        <br />
        <span className="flex gap-[16px] heading-one text-neutal-800">
          My Design Process
        </span>
        <div className=" text-center md:text-left  justify-start body-one text-neutral-600">
          At the start of a project, I hold a <u>brainstorming</u> session and
          create a mood board to establish the overall direction and style. The
          mood board is a collection of visual elements that help to convey the
          desired mood and aesthetic. Then, I conduct <u>user research</u> and{" "}
          <u>competitive analysis</u> to understand the needs and preferences of
          the target audience, and to identify any problems or pain points. I
          also research the competition to see how we can differentiate
          ourselves. After gaining a good understanding of the project and
          audience, I create rough drafts called <u>wireframes</u> and{" "}
          <u>prototypes</u> to test the design and get feedback. Finally, I use
          a <u>design system</u> to create a cohesive final design that is
          consistent and visually appealing, with elements like typography and
          color palettes used consistently across different products or
          platforms.
        </div>
        {/* <Card title="Brainstroming" /> */}
      </div>
    </PageView>
  );
};

export default ProcessPage;
