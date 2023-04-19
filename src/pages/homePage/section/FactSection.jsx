import RandomFacts from "./facts/RandomFacts";

const FactSection = () => {
  return (
    <section className=" w-full  my-[160px] ">
      <div className="text-left pt-[64px] ">
        <span className="text-brand-main caption-one">Facts.</span>
        <p className="heading-one text-neutral-800">Random Facts</p>
        <span className="text-center md:text-left body-one text-neutral-600">
          Below are the random facts that I have experienced and form book I
          have read...
        </span>
        <div className=" my-[48px] ">
          <RandomFacts />
        </div>
      </div>
    </section>
  );
};

export default FactSection;
