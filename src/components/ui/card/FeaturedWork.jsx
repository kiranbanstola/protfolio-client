import React from "react";
import MyButton from "../MyButton";
import { ArrowSquareOut } from "@phosphor-icons/react";

const FeaturedWork = ({ post }) => {
  return (
    <section className="flex flex-col gap-8 ">
      {post.project.featuredImage && (
        <img
          src={post.project.featuredImage.asset.url}
          alt=""
          className="w-full aspect-[16/9] object-scale-down rounded-[48px] "
        />
      )}
      <div className="w-full flex flex-col md:flex-row gap-8  ">
        <div className="w-full flex flex-col lg:flex-col gap-2 ">
          <p className="text-neutral-900 heading-one w-full ">
            {post.project.title}
          </p>
          <p className="text-neutral-600 tagline w-full">
            {post.project.summary}
          </p>
        </div>
        <MyButton type="primarybutton" icon={<ArrowSquareOut size={24} />}>
          {post.buttonlabel}{" "}
        </MyButton>
      </div>
    </section>
  );
};

export default FeaturedWork;
