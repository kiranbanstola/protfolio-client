const DesignProcessCard = ({ step, title, description }) => {
  return (
    <div className="flex flex-col gap-[24px] ">
      <p
        className=" bg-neutral-900 text-neutral-0 hover:bg-neutral-0 hover:border-[2px] hover:text-neutral-900
                    h-[64px] w-[64px] px-[16px] py-[24px] rounded-[8px] rounded-tr-[24px] 
                    heading-three"
      >
        {step}
      </p>
      <div className="flex flex-col gap-[8px] ">
        <p className="heading-three text-neutral-900">{title}</p>
        <p className="body-one text-neutral-600 ">{description}</p>
      </div>
    </div>
  );
};

export default DesignProcessCard;
