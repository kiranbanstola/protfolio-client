// Import React and other necessary dependencies
import React from "react";
import MyButton from "../../components/ui/MyButton.jsx";

const WorkCard = ({ post }) => (
  <div className="flex flex-col md:flex-row card-24 hoverstate md:items-center">
    <div className="flex flex-col p-[32px] gap-[16px]">
      <img
        src={post.project.logoImage.asset.url}
        alt=""
        className="max-h-[40px] object-contain object-left"
      ></img>

      <span className="flex flex-col gap-[4px]">
        <p className="text-content-primary heading-three">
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

      <p className="text-content-secondary body-one">{post.project.summary}</p>
      <span>
        <MyButton type="secondarybutton">{post.buttonlabel}</MyButton>
      </span>
    </div>
    <img
      src={post.project.mainImage.asset.url}
      alt=""
      className=" max-w-[768px] md:max-w-[480px]  aspect-[32/25]"
    />
  </div>
);

export default WorkCard;
