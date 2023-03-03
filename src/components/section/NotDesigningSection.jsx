import TextBrush from "../ui/textBrush/TextBrush";

const NotDesigningSection = () => {
  return (
    <div>
      <div className="text-left py-[64px] ">
        <span className="text-brand-main caption-one ">Moments.</span>
        <p className="heading-one text-neutral-800">When I am not Designing.</p>
      </div>
      <div className="flex flex-col  md:flex-row items-center gap-[56px] lg:justify-between">
        <div className="text-center w-full md:text-left justify-start body-one text-neutral-600 mt-[24px] ">
          During my free time I love to{" "}
          <span className="text-neutral-600 caption font-bold hover:underline">
            <TextBrush text="Travel" />
          </span>{" "}
          and{" "}
          <span className="text-neutral-600 font-bold hover:underline">
            Capture
          </span>{" "}
          the Moments.
        </div>
        <div className="flex flex-col w-full gap-[24px] "></div>
      </div>
    </div>
  );
};

export default NotDesigningSection;
