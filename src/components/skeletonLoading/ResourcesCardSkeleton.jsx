import React from "react";

const ResourcesCardSkeleton = () => {
  return (
    <div className="h-[400px] relative rounded-[24px] animate-pulse flex flex-col justify-end bg-background-default">
      <div className="w-full h-full rounded-[24px] absolute top-0 left-0 right-0 bottom-0"></div>
      <div className="w-full flex flex-col gap-[8px] p-[24px]">
        <div className="bg-background-active h-6 w-1/2 rounded-md"></div>{" "}
        {/* Placeholder for Pill */}
        <div className="bg-background-active h-8 w-full rounded-md"></div>{" "}
        {/* Placeholder for name */}
        <div className="bg-background-active h-6 w-3/4 rounded-md"></div>{" "}
        {/* Placeholder for button label */}
      </div>
    </div>
  );
};

export default ResourcesCardSkeleton;
