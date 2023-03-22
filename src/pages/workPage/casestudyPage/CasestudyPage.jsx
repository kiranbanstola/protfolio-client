import PageView from "../../../components/pageView/PageView";
import HeadingImage from "./section/HeadingImage";
import ProjectInformation from "./section/ProjectInformation";
import Section from "./section/Section";

const CasestudyPage = () => {
  return (
    <PageView>
      <section className=" flex flex-col mt-[60px] gap-[48px]">
        <HeadingImage />
        <ProjectInformation />
        <Section heading="Problem Statement" />

        {/* <Process /> */}
        {/* <DesignToolKit /> */}
        {/* <Solution /> */}
        {/* <OurVision /> */}
        {/* <Feature /> */}
        {/* <Wireframing /> */}
        {/* <Research /> */}
        {/* <StyleGuide /> */}
        {/* <TheImpact /> */}
        {/* <Learning /> */}
        {/* <ProjectSummary /> */}
      </section>
    </PageView>
  );
};

export default CasestudyPage;
