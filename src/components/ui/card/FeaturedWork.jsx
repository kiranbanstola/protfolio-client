import React from "react";
import MyButton from "../MyButton";

const FeaturedWork = ({ post }) => {
  return (
    <section className="flex flex-col shadow-[0_0_8px_0_rgba(0,0,0,0.1)]  bg-white rounded-[32px] ">
      <div className="w-full flex flex-col md:flex-row gap-[32px] p-[40px] ">
        <div className="w-full flex flex-col lg:flex-row gap-[16px] lg:gap-[32px]">
          <p className="text-charcoal_grey-900 heading-one w-full ">
            {post.project.title}
          </p>
          <p className="text-charcoal_grey-600 tagline w-full">
            {post.project.summary}
          </p>
        </div>
        <MyButton type="secondarybutton">{post.buttonlabel} </MyButton>
      </div>
      {post.project.featuredImage && (
        <img
          src={post.project.featuredImage.asset.url}
          alt=""
          className="w-full aspect-[16/9] object-scale-down rounded-[32px] "
        />
      )}
    </section>
  );
};

export default FeaturedWork;
