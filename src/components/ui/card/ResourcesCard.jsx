// ResourcesCard.jsx
import Pill from "../Pill";
import { ArrowRight } from "@phosphor-icons/react";

const ResourcesCard = ({ resources, imgalt }) => {
  return (
    <section className="h-[420px] relative hoverstate rounded-[24px]  flex flex-col justify-end ">
      <img
        src={resources.image.asset.url}
        alt={imgalt}
        className="w-full h-full rounded-[24px] absolute top-0 left-0 right-0 bottom-0 object-cover inline-block -z-[1]"
      />
      <div className=" w-full flex flex-col gap-[8px]  p-[24px]">
        <Pill text={resources.downloads} />
        <div className="heading-four text-charcoal_grey-900">
          {resources.name}
        </div>
        <div className="flex text-charcoal_grey-600 items-center gap-[4px] body-one hover:underline ">
          {resources.buttonlabel}
          <ArrowRight size={24} className="text-charcoal_grey-600" />
        </div>
      </div>
    </section>
  );
};

export default ResourcesCard;
