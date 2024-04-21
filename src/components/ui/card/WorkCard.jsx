import React from "react";
import MyButton from "../MyButton";

const WorkCard = ({ post }) => {
  return (
    <section className="flex flex-col gap-[48px]">
      <div className="flex flex-col md:flex-row rounded-[32px] hoverstate2 md:items-center overflow-clip">
        <div className="flex flex-col w-full md:w-2/5 p-[32px] gap-[24px]">
          <img
            src={post.project.logoImage.asset.url}
            alt=""
            className="max-h-[40px] object-contain object-left"
          ></img>

          <span className="flex flex-col gap-[4px]">
            <p className="text-charcoal_grey-900 heading-two">
              {post.project.title}
            </p>
            <span>
              <span className="text-content-tertiary body-one">
                {post.project.role}
              </span>{" "}
              ·{" "}
              <span className="text-content-tertiary body-one">
                {post.project.duration}
              </span>
            </span>
          </span>

          <p className="text-charcoal_grey-600 body-one">
            {post.project.summary}
          </p>
          <span>
            <MyButton type="secondarybutton">{post.buttonlabel}</MyButton>
          </span>
        </div>
        <img
          src={post.project.mainImage.asset.url}
          alt=""
          className=" w-full md:w-3/5  aspect-[32/25]"
        />
      </div>
      <hr />
    </section>
  );
};

export default WorkCard;
