import React from "react";

const ResourcesCardSkeleton = () => {
  return (
    <div className="h-[400px] relative rounded-[24px] animate-pulse flex flex-col justify-end bg-charcoal_grey-100">
      <div className="w-full h-full rounded-[24px] absolute top-0 left-0 right-0 bottom-0"></div>
      <div className="w-full flex flex-col gap-[8px] p-[24px]">
        <div className="bg-charcoal_grey-300 h-6 w-1/2 rounded-md"></div>{" "}
        <div className="bg-charcoal_grey-300 h-8 w-full rounded-md"></div>{" "}
        <div className="bg-charcoal_grey-300 h-6 w-3/4 rounded-md"></div>{" "}
      </div>
    </div>
  );
};

export default ResourcesCardSkeleton;
