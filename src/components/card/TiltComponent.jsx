import Tilt from "react-parallax-tilt";

const TiltComponent = ({ imageUrl, alt }) => {
  return (
    <Tilt
      glareEnable={true}
      tiltMaxAngleX={10}
      tiltMaxAngleY={10}
      perspective={1000}
      gyroscope={true}
    >
      <div className=" p-[16px] rounded-[16px] shadow max-w-full ">
        <img src={imageUrl} alt="" className="rounded-[16px] " />
      </div>
    </Tilt>
  );
};

export default TiltComponent;
