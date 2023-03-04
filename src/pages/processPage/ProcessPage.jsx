import PageView from "../../components/pageView/PageView";
import line from "../../assets/svg/line.svg";

const ProcessPage = () => {
  return (
    <PageView>
      <div className="py-[64px] text-left">
        <span className="text-brand-main caption-one">Design Process.</span>
        <span className="flex gap-[16px] heading-one text-neutal-800">
          My Design Process
        </span>
      </div>
      <div className="flex flex-col gap-[16px] relative ">
        <img
          src={line}
          alt="line"
          className="absolute top-[400px] invisible md:visible left-1/2 transform -translate-x-1/2 -translate-y-1/2   "
        />
        <div className="flex flex-row z-1">
          {/* Image */}
          <div className="w-full hidden sm:flex "></div>
          {/* Contain */}
          <div className="w-full rounded-[16px] bg-neutral-50 p-[32px] gap-[8px]">
            <div className="text-brand-main heading-three">Step 1</div>
            At the start of a project, I hold a <b>Brainstorming</b> session and
            create a <b>Moodboard</b> to establish the overall direction and
            style.
          </div>
        </div>

        <div className="flex flex-row z-0">
          {/* Contain */}
          <div className="w-full rounded-[16px] bg-neutral-50 p-[32px] gap-[8px]">
            <div className="text-brand-main heading-three">Step 2</div>
            Then, I will do <b>Research</b> to understand the needs and
            preferences of the target audience, and to identify any problems or
            pain points.
          </div>
          {/* Image */}
          <div className="w-full hidden sm:flex "></div>
        </div>

        <div className="flex flex-row z-0">
          {/* Image */}
          <div className="w-full hidden sm:flex "></div>
          {/* Contain */}
          <div className="w-full rounded-[16px] bg-neutral-50 p-[32px] gap-[8px]">
            <div className="text-brand-main heading-three">Step 3</div>
            After gaining a good understanding of the project and audience, I
            create rough drafts called of <b>Wireframes</b> and{" "}
            <b>Prototypes</b> to test the design and get feedback.
          </div>
        </div>

        <div className="flex flex-row z-0">
          {/* Contain */}
          <div className="w-full rounded-[16px] bg-neutral-50 p-[32px] gap-[8px]">
            <div className="text-brand-main heading-three">Step 4</div>
            Then, I will then create a <b>Style Guide</b> to create a cohesive
            final design that is consistent and visually appealing, which solves
            the user need and problem.
          </div>
          {/* Image */}
          <div className="w-full hidden sm:flex "></div>
        </div>

        <div className="flex flex-row z-1">
          {/* Image */}
          <div className="w-full hidden sm:flex "></div>
          {/* Contain */}
          <div className="w-full rounded-[16px] bg-neutral-50 p-[32px] gap-[8px]">
            <div className="text-brand-main heading-three">Step 5</div>
            Finally, I will also attach <b>Developer Handoff</b> which will
            contain the user flow and information that will help developer know
            the system and build it.
          </div>
        </div>
      </div>
    </PageView>
  );
};

export default ProcessPage;
