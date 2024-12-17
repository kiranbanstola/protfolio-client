import React from "react";
import MyButton from "../MyButton";
import { ArrowSquareOut } from "@phosphor-icons/react";

const FeaturedWork = ({ post }) => {
  return (
    <section className="flex flex-col gap-8 justify-center items-center  ">
      {post.project.featuredImage && (
        <img
          src={post.project.featuredImage.asset.url}
          alt=""
          className="w-full aspect-[16/9] object-scale-down rounded-3xl md:rounded-[48px] "
        />
      )}
      <div className="w-full flex flex-col lg:flex-col gap-2 ">
        <p className="text-neutral-900 heading-one text-center w-full ">
          {post.project.title}
        </p>
        <p className="text-neutral-600 tagline text-center w-full">
          {post.project.summary}
        </p>
      </div>
      <span>
        <MyButton type="primarybutton" icon={<ArrowSquareOut size={24} />}>
          {post.buttonlabel}{" "}
        </MyButton>
      </span>
    </section>
  );
};

export default FeaturedWork;
