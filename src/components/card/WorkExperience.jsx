import Tilt from "react-parallax-tilt";

const WorkExperience = ({ imageUrl, alt }) => {
  return (
    <Tilt
      className="parallax-effect-glare-scale "
      perspective={500}
      glareEnable={true}
      glareMaxOpacity={0.45}
      scale={1.02}
    >
      <div className="inner-element">
        <div className=" flex justify-between items-center p-[32px] gap-16 rounded-xl shadow-xl">
          <div>
            <img className="w-[100px]" src={imageUrl} alt="BlackTech Logo" />
          </div>
          <div className=" flex flex-col">
            <label-semibold>Black Tech.</label-semibold>
            <label-light>UI Designer</label-light>
          </div>
          <h3 className="w-[100px]"> Mar, 2022- Present</h3>
        </div>
      </div>
    </Tilt>
  );
};
export default WorkExperience;
