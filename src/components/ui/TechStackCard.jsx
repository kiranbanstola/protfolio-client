import Pill from "./Pill";

const TechStackCard = ({ title, icon, alt, pillsData, description }) => {
  return (
    <div className="flex flex-col w-full h-fit border-[2px] card-24 hoverstate p-[16px] gap-[16px] border-neutral-50 rounded-[24px]">
      <div className="flex flex-row gap-[16px] items-center ">
        <img
          src={icon}
          alt={alt}
          className=" h-[56px] p-[12px] bg-neutral-0 rounded-[16px] border-[1px] border-neutral-300"
        />
        <span className="body-one font-bold text-neutral-800">{title}</span>
        <span className="flex gap-[16px]">
          {pillsData?.map((pill, index) => (
            <Pill key={index} text={pill.text} color={pill.color} />
          ))}
        </span>
      </div>
      <span className="text-start body-one text-neutral-600">
        {description}
      </span>
    </div>
  );
};

export default TechStackCard;
