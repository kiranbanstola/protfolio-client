import SectionTitle from "../../../components/ui/SectionTitle";
import RandomFacts from "./facts/RandomFacts";

const FactSection = () => {
  return (
    <section className=" w-full  my-[120px] ">
      <SectionTitle
        title="Random Facts"
        description="Below are the random facts that I have experienced and form book I
        have read..."
      />

        <RandomFacts />
    </section>
  );
};

export default FactSection;
