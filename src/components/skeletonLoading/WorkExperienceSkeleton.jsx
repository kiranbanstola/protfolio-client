const WorkExperienceSkeleton = () => {
  return (
    <section className="w-full flex flex-col gap-4 animate-pulse">
      <div className="flex flex-row items-center gap-4 max-w-fit">
        <div className="rounded-full h-16 w-16 bg-charcoal_grey-100"></div>
        <div className="flex flex-col">
          <div className="flex flex-row gap-2 items-center text-charcoal_grey-100">
            <span className="w-20 h-4 bg-charcoal_grey-100"></span>
            <span>|</span>
            <span className="w-20 h-4 bg-charcoal_grey-100"></span>
          </div>
          <div className="flex flex-row gap-2 items-center text-charcoal_grey-100">
            <span className="w-20 h-4 bg-charcoal_grey-100"></span>
          </div>
        </div>
      </div>
      <div className="h-8 bg-charcoal_grey-100"></div>
    </section>
  );
};

export default WorkExperienceSkeleton;
