import "./CardHover.css";

import React from "react";

const CardHover = ({ imageURL }) => {
  return (
    <div className="cards flex gap-[16px]">
      <div className="card relative w-[300px] h-[400px] rounded-[16px] cursor-pointer group">
        <div className="card-bg absolute w-full h-full p-[16px] rounded-[16px] tracking-[2px] origin-top-left">
          <p className=" text-white opacity-25 text-[8px] font-semibold uppercase tracking-[2px]">
            Lorem, ipsum
          </p>
        </div>
        <div className=" card-cta absolute right-0 bottom-0 h-full w-full  aspect-video rounded-[16px] transition-[0.5s] group-hover:transform group-hover:translate-x-[40px] group-hover:rotate-[7deg]">
          <p className="absolute rotate-45 text-white text-[10px] font-semibold uppercase tracking-[2px] right-4 top-4 text-center">
            Tap <br /> to <br /> read
          </p>
        </div>
        <div className="card-fg absolute w-full h-full backdrop-blur-[25px] text-white origin-top-left transition duration-300 p-[24px] rounded-[16px]  ">
          <p className="heading-three uppercase tracking-[2px] mb-[2em]">
            {" "}
            Case Study
          </p>
          <p className=" body-one">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus
            cum dicta ut amet minus impedit, molestias iure numquam voluptatem,
            neque in dolor nesciunt, asperiores ea obcaecati error odio corrupti
            fuga.
          </p>
        </div>
        <div className="absolute w-[125px] h-[100px] bottom-0">
          <img src={imageURL} alt="" className="object-contain" />
        </div>
      </div>
    </div>
  );
};

export default CardHover;
