import Pill from "./Pill";
import { ArrowRight } from "@phosphor-icons/react";

const ResourcesCard = ({
  productlink,
  imglink,
  imgalt,
  title,
  ctalabel,
  ptext,
  pcolor,
}) => {
  return (
    <a
      href={productlink}
      rel="noreferrer"
      target="_blank"
      className="h-[400px] relative hoverstate rounded-[24px]  flex flex-col justify-end "
    >
      <img
        src={imglink}
        alt={imgalt}
        className="w-full h-full rounded-[24px] absolute top-0 left-0 right-0 bottom-0 object-cover inline-block -z-[1]"
      />
      <div className=" w-full flex flex-col gap-[8px]  p-[24px]">
        <Pill text={ptext} color={pcolor} />
        <div className="heading-four text-content-primary">{title}</div>
        <div className=" flex text-content-tertiary items-center gap-[4px] body-one hover:underline ">
          {ctalabel}
          <ArrowRight size={24} className="text-content-tertiary" />
        </div>
      </div>
    </a>
  );
};

export default ResourcesCard;
