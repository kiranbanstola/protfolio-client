import "./CircleEffect.css";

const CircleEffect = ({ imageUrl, imageClassName = "", name, rotateValue }) => {
  return (
    <div className="circle relative w-[200px] h-[200px] rounded-full flex justify-center items-center">
      <div className="logo absolute w-[150px] h-[150px] rounded-full flex items-center justify-center">
        <img src={imageUrl} alt="" className={imageClassName} />
      </div>

      <p className="text w-full h-full">
        {name.split("").map((item, i) => (
          <span
            className="absolute left-1/2 origin-[0px_100px] "
            key={i}
            style={{ transform: `rotate(${i * rotateValue}deg)` }}
          >
            <p2-body>{item}</p2-body>
          </span>
        ))}
      </p>
    </div>
  );
};

export default CircleEffect;
