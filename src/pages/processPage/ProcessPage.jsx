import PageView from "../../components/pageView/PageView";
import DesignProcessCard from "../../components/ui/DesignProcessCard";

const ProcessPage = () => {
  return (
    <PageView className="flex flex-col gap-[120px]">
      <section className="flex flex-col gap-[48px]">
        <span className="text-left pt-[64px] text-secondary-main label-1-low ">
          1. Design Process.
          <hr className="my-[16px]" />
          <div className=" text-center md:text-left  justify-start body-1-r text-neutral-700 max-w-[680px]">
            Every project is unique, yet they all follow the same basic
            procedure. I will begin the project with a brief
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#ED9916] via-[#AC1DDB]   to-[#33ADFC] ">
              {" "}
              brainstorm{" "}
            </span>
            of user flow thoughts and a mood board. After I understand the
            concept, I will do
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#ED9916] via-[#AC1DDB]   to-[#33ADFC] ">
              {" "}
              user research{" "}
            </span>
            and
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#ED9916] via-[#AC1DDB]   to-[#33ADFC] ">
              {" "}
              competitive analysis,
            </span>
            break down pain points, and provide solutions. The next process will
            be
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#ED9916] via-[#AC1DDB]   to-[#33ADFC] ">
              {" "}
              wireframing{" "}
            </span>
            and
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#ED9916] via-[#AC1DDB]   to-[#33ADFC] ">
              {" "}
              prototyping,{" "}
            </span>
            and after I have everything in place and have received positive
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#ED9916] via-[#AC1DDB]   to-[#33ADFC] ">
              {" "}
              user testing{" "}
            </span>
            input, I will construct a modern and clean UI design utilizing
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#ED9916] via-[#AC1DDB]   to-[#33ADFC] ">
              {" "}
              Design system.{" "}
            </span>
          </div>
        </span>
      </section>
      <section className="flex flex-col gap-[48px]">
        <span className="text-left pt-[64px] text-secondary-main label-1-low ">
          2. Design Principle.
          <hr className="my-[16px]" />
          <div className=" text-center md:text-left  justify-start body-1-r text-neutral-700 max-w-[620px]">
            Designers adhere to those rules to create pleasant user experiences
            and visually appealing end products. These rules are tools and
            guidelines that help the designer create a sense of harmony and
            balance in their designs. They guarantee usability and an overall
            pleasing effect for viewers and users.
          </div>
        </span>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px] ">
          <DesignProcessCard
            designNumber="01"
            designTitle="Empathize"
            designDescription=""
          />
          <DesignProcessCard
            designNumber="02"
            designTitle="Visual Hierarchy"
            designDescription="Sometimes I have a hard time figuring out where to look on a page, it's more than likely that it's layout is missing a clear visual hierarchy. So, to create a clear visual hierarchy, I use 2-3 typeface sizes to indicate to users what pieces of content are most important and use bright colors for important items and muted colors for less important ones. Just like in this Card."
          />
          <DesignProcessCard
            designNumber="03"
            designTitle="Usability"
            designDescription="How easily a person can accomplish a given task with the product, to make a usability I will be focusing on research-based, and user-tested design decisions, So that I can make as easy as possible for users to do what they need to do with the product."
          />
          <DesignProcessCard
            designNumber="04"
            designTitle="Accessibility"
            designDescription="Accessibility describes how many people can use the interface. This usually involves designing for people with various types of disabilities, such as vision, hearing, mobility, cognitive, etc."
          />
          <DesignProcessCard
            designNumber="05"
            designTitle="Consistency"
            designDescription="Consistency is one of the reason for every successful and popular product. It will help user to navigate through your app or product easily which will always be the positive side for your product."
          />
        </div>
      </section>
    </PageView>
  );
};

export default ProcessPage;
