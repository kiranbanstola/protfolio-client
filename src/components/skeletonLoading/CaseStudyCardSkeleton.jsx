import React from "react";

const CaseStudyCardSkeleton = () => {
  return (
    <section className="w-full flex flex-col  md:flex-row  rounded-[24px]  md:items-center bg-charcoal_grey-100 animate-pulse">
      <div className="flex flex-col w-full md:w-1/2 p-[24px] gap-[24px]">
        <div className="bg-charcoal_grey-300 h-12 w-[50%] rounded-md"></div>{" "}
        <div className="flex flex-col gap-[8px]">
          <div className="bg-charcoal_grey-300 h-10 w-[60%] rounded-md"></div>{" "}
          <div className="bg-charcoal_grey-300 h-6 w-[90%] rounded-md"></div>{" "}
        </div>
        <div className="flex flex-col gap-[8px]">
          <div className="bg-charcoal_grey-300 h-6 w-[100%] rounded-md"></div>{" "}
          <div className="bg-charcoal_grey-300 h-6 w-[70%] rounded-md"></div>{" "}
        </div>
        <div className="bg-charcoal_grey-300 h-[40px] w-[60%] rounded-md"></div>{" "}
      </div>
      <div className=" flex md:w-1/2">
        <div className="bg-charcoal_grey-300 w-[100%] h-[300px] rounded-[24px] m-[32px]"></div>{" "}
      </div>
    </section>
  );
};

export default CaseStudyCardSkeleton;
