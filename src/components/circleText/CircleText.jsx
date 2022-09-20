const CircleText = ({ imageUrl, alt, toolName }) => {
  return (
    <div className="flex justify-center align-center ">
      <div
        className="flex relative justify-center items-center w-[200px] h-[200px] rounded-full "
        style={{ backgroundColor: "white" }}
      >
        <img
          src={imageUrl}
          alt=""
          className=" absolute w-[100px]  rounded-full bg-cover	
        "
          style={{ backgroundColor: "red" }}
        />
        <div className="absolute w-[100%] h=[100%]">
          {toolName.split("").map((item, i) => (
            <p key={i} className={`absolute rotate-${i + 1}`}>
              {item}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};
export default CircleText;
