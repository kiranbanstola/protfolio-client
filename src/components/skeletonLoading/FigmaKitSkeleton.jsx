const FigmaKitSkeleton = () => {
  return (
    <section className="flex flex-col gap-4 animate-pulse">
      <div className="rounded-[40px] h-[300px] bg-neutral-200 animate-pulse" />

      <div className="w-full flex flex-row gap-2 z-20 h-fit">
        <div className="flex flex-col w-full gap-2">
          <div className="h-8 bg-neutral-200 rounded-full w-3/4 animate-pulse" />
          <div className="flex items-center gap-1">
            <div className="h-8 bg-neutral-200 rounded-full w-1/2 animate-pulse" />
          </div>
        </div>

        <div className="flex flex-row gap-2 items-start">
          <div className="w-8 h-8 bg-neutral-200 rounded-full animate-pulse" />
          <div className="h-8 w-16 bg-neutral-200 rounded-full  animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default FigmaKitSkeleton;
