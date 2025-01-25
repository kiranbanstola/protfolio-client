import React from "react";
// import MyButton from "../MyButton";
// import { ArrowSquareOut } from "@phosphor-icons/react";

const FeaturedWork = ({ post }) => {
  return (
    <section className="flex flex-col gap-8 justify-center items-center relative  overflow-clip bg-[#F4F9FF] rounded-3xl md:rounded-[48px] shadow-sm ">
      <div className="w-full flex flex-col lg:flex-col gap-2 py-8 px-8 text-left">
        <p className="text-neutral-900 heading-one w-full ">
          {post.project.title}
        </p>
        <p className="text-neutral-600 tagline w-full">
          {post.project.summary}
        </p>
      </div>
      {/* <span>
        <MyButton type="primarybutton" icon={<ArrowSquareOut size={24} />}>
        {post.buttonlabel}{" "}
        </MyButton>
        </span> */}
      {post.project.featuredImage && (
        <img
          src={post.project.featuredImage.asset.url}
          alt=""
          className="w-full aspect-[16/9] object-scale-down  "
        />
      )}
      <div className="h-full w-full absolute bottom-0 mx-auto hover:imagehighlight opacity-25 "></div>
    </section>
  );
};

export default FeaturedWork;
