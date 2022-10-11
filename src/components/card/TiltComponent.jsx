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
      <div className=" p-4 rounded-xl shadow max-w-full ">
        <img src={imageUrl} alt="" className="rounded-2xl " />
      </div>
    </Tilt>
  );
};

export default TiltComponent;
