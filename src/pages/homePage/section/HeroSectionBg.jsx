import React from "react";
import circle1 from "../../../assets/svg/Circle1.svg";
import circle2 from "../../../assets/svg/Circle2.svg";
import circle3 from "../../../assets/svg/Circle3.svg";
import circle4 from "../../../assets/svg/Circle4.svg";
import circle5 from "../../../assets/svg/Circle5.svg";

const HeroSectionBg = ({ alt }) => {
  const circleStyle = {
    transform: `perspective(1200px) rotate(34deg)`,
    zIndex: 8,
  };
  return (
    <div>
      <section className="absolute top-0 left-0 right-0 bottom-0  overflow-hidden ">
        <img
          src={circle1}
          className="w-[924px]  h-[169px] absolute top-[60px] right-[240px] opacity-10  blur-[53px] "
          style={circleStyle}
          alt="circle shadow"
        />
        <img
          src={circle2}
          className="w-[924px]  h-[169px] absolute top-[-156px] left-[-305px] opacity-100  blur-[53px] "
          style={circleStyle}
          alt="circle shadow"
        />
        <img
          src={circle3}
          className="w-[924px]  h-[169px] absolute top-[244px] left-[-325px] opacity-20  blur-[53px] "
          style={circleStyle}
          alt="circle shadow"
        />
        <img
          src={circle4}
          className="w-[924px]  h-[169px] absolute top-[-166px] left-[145px] opacity-30  blur-[53px] "
          style={circleStyle}
          alt="circle shadow"
        />
        <img
          src={circle5}
          className="w-[924px]  h-[169px] absolute top-[-290px] right-[-440px] opacity-[15px]  blur-[53px] "
          style={circleStyle}
          alt="circle shadow"
        />
      </section>
    </div>
  );
};

export default HeroSectionBg;
