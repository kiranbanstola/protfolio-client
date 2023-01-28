const NotDesigningSection = () => {
  return (
    <div>
      <div className="text-left py-[64px] ">
        <span className="text-brand-main label-1-low ">Moments.</span>
        <p className="display-2 text-neutral-800">When I am not Designing.</p>
      </div>
      <div className="flex flex-col  md:flex-row items-center gap-[56px] lg:justify-between">
        <div className="text-center w-full md:text-left justify-start body-1-r text-neutral-600 ">
          During my free time I love to{" "}
          <span className="text-neutral-600 body-1-m hover:underline">
            Travel
          </span>{" "}
          and{" "}
          <span className="text-neutral-600 body-1-m hover:underline">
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
