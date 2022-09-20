import Tilt from "react-parallax-tilt";

const WorkExperience = ({ imageUrl, alt, companyName, position, workTime }) => {
  return (
    <Tilt
      perspective={500}
      glareEnable={true}
      glareMaxOpacity={0.45}
      scale={1.02}
    >
      <div className="inner-element">
        <div className=" flex justify-between items-center p-[32px] gap-16 rounded-xl shadow-xl">
          <div>
            <img className="w-[100px]" src={imageUrl} alt="" />
          </div>
          <div className=" flex flex-col">
            <label-semibold>{companyName}</label-semibold>
            <label-light>{position}</label-light>
          </div>
          <h3 className="w-[100px]">{workTime}</h3>
        </div>
      </div>
    </Tilt>
  );
};
export default WorkExperience;
