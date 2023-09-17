import React from "react";
import PageView from "../pageView/PageView";

const CaseStudySkeleton = () => {
  return (
    <PageView className="w-full flex flex-col gap-[48px]">
      {/* Heading and Link */}
      <div className="flex flex-row gap-[24px] items-center">
        <div className="bg-background-default animate-pulse rounded-md  w-full h-16"></div>

        <div className="flex flex-col md:flex-row gap-[8px]">
          <div className="bg-background-default animate-pulse rounded-md  w-16 h-16"></div>
          <div className="bg-background-default animate-pulse rounded-md  w-16 h-16"></div>
          <div className="bg-background-default animate-pulse rounded-md  w-16 h-16"></div>
        </div>
      </div>

      {/* Overview */}
      <div className="flex flex-col gap-[8px]">
        <div className="bg-background-default animate-pulse rounded-md  w-32 h-8"></div>
        <div className="bg-background-default animate-pulse rounded-md  w-full h-6 max-w-full"></div>
        <div className="bg-background-default animate-pulse rounded-md  w-full h-6 max-w-full"></div>
        <div className="bg-background-default animate-pulse rounded-md  w-full h-6 max-w-[400px]"></div>
      </div>

      {/* Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-[16px]">
        <div className="flex flex-col gap-[8px]">
          <div className="bg-background-default animate-pulse rounded-md  w-32 h-8"></div>
          <div className="bg-background-default animate-pulse rounded-md  w-full h-6 max-w-[150px]"></div>
        </div>

        <div className="flex flex-col gap-[8px]">
          <div className="bg-background-default animate-pulse rounded-md  w-32 h-8"></div>
          <div className="bg-background-default animate-pulse rounded-md  w-full h-6 max-w-[150px]"></div>
        </div>

        <div className="flex flex-col gap-[8px]">
          <div className="bg-background-default animate-pulse rounded-md  w-32 h-8"></div>
          <div className="bg-background-default animate-pulse rounded-md  w-full h-6 max-w-[150px]"></div>
        </div>
      </div>

      {/* Image */}
      <div className="bg-background-default animate-pulse rounded-md  aspect-video"></div>
    </PageView>
  );
};

export default CaseStudySkeleton;
