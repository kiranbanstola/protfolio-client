import Pill from "./Pill";

const TechStackCard = ({ title, icon, alt, pillsData, description }) => {
  return (
    <div className="flex flex-col w-full h-fit card-24 hoverstate p-[24px] gap-[16px] rounded-[24px]">
      <div className="flex flex-row gap-[16px] items-center ">
        <img
          src={icon}
          alt={alt}
          className=" h-[64px] w-[64px] p-[16px]  rounded-full border-[1px] border-border-primary/[.12]"
        />
        <span className="heading-four text-content-primary">{title}</span>
        <span className="flex gap-[16px]">
          {pillsData?.map((pill, index) => (
            <Pill key={index} text={pill.text} color={pill.color} />
          ))}
        </span>
      </div>
      <span className="text-start body-one text-content-tertiary">
        {description}
      </span>
    </div>
  );
};

export default TechStackCard;
