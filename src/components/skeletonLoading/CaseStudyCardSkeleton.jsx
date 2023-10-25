import React from "react";

const CaseStudyCardSkeleton = () => {
  return (
    <section className="w-full flex flex-col  md:flex-row border-[1.5px] border-border-primary/24 rounded-[24px]  md:items-center animate-pulse">
      {/* Heading and Link */}
      <div className="flex flex-col w-full md:w-1/2 p-[24px] gap-[24px]">
        <div className="bg-background-default h-12 w-[50%] rounded-md"></div>{" "}
        {/* Skeleton for logo */}
        <div className="flex flex-col gap-[8px]">
          <div className="bg-background-default h-10 w-[60%] rounded-md"></div>{" "}
          {/* Skeleton for title */}
          <div className="bg-background-default h-6 w-[90%] rounded-md"></div>{" "}
          {/* Skeleton for role and duration */}
        </div>
        <div className="flex flex-col gap-[8px]">
          <div className="bg-background-default h-6 w-[100%] rounded-md"></div>{" "}
          <div className="bg-background-default h-6 w-[70%] rounded-md"></div>{" "}
        </div>
        {/* Skeleton for summary */}
        <div className="bg-background-default h-[40px] w-[60%] rounded-md"></div>{" "}
        {/* Skeleton for button */}
      </div>
      <div className=" flex md:w-1/2">
        <div className="bg-background-default w-[100%] h-[300px] rounded-[24px] m-[32px]"></div>{" "}
      </div>
      {/* Skeleton for image */}
    </section>
  );
};

export default CaseStudyCardSkeleton;
