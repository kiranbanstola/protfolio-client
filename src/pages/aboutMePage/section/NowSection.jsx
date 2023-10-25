import NowCard from "../../../components/ui/NowCard";
import SectionTitle from "../../../components/ui/SectionTitle";

const NowSection = () => {
  return (
    <section>
      <SectionTitle
        title="Now"
        description="This is a now section, and if you have your own site, you should make one, too. Updated on Wednesday 25th November, 2023 from Pokhara, Nepal. Inspired by"
        link="https://sive.rs/now"
        text="Derek Silvers"
      />
      <section className=" flex flex-col gap-[24px]">
        <NowCard
          heading="Figma New Update"
          description="Figma recently launch new update about variable and currently I am learning to implement it and trying to make a SUDOKU using the variable feature."
        />
        {/* <NowCard
          heading="Figma New Update"
          description="Figma recently launch new update about variable and currently I am learning to implement it and trying to make a SUDOKU using the variable feature."
        /> */}
        {/* <NowCard
          heading="Google Figma UX Course"
          description="I am currently in Google UX 5th Course which is creating HI-FI Prototypes in Figma. My project for this course is to create a Pet Adopting App and I amd currently working to make the Hi-Fidelity design of the app."
        /> */}
      </section>
    </section>
  );
};

export default NowSection;
