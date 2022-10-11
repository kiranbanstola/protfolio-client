import Tilt from "react-parallax-tilt";

const WorkExperience = ({
  imageUrl,
  companyName,
  position,
  startDate,
  endDate,
}) => {
  return (
    <Tilt
      perspective={500}
      glareEnable={true}
      glareMaxOpacity={0.45}
      scale={1.02}
    >
      <div className="grid grid-cols-3  max-w-full lg:max-w-full  items-center p-[32px] rounded-xl shadow-2xl">
        <div>
          <img src={imageUrl} className="w-[100px]" />
        </div>
        <div className=" grid grid-rows-2 justify-center ">
          <label-semibold className="text-center">{companyName}</label-semibold>
          <label-light>{position}</label-light>
        </div>
        <div className=" grid grid-rows-2 justify-end ">
          <h3 className="text-left">{startDate}</h3>
          <h3>{endDate}</h3>
        </div>
      </div>
    </Tilt>
  );
};
export default WorkExperience;
