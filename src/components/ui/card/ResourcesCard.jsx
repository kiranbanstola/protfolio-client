// ResourcesCard.jsx
import Pill from "../Pill";
import { ArrowRight } from "@phosphor-icons/react";

const ResourcesCard = ({ resources, imgalt }) => {
  return (
    <section className="h-[420px] relative hoverstate rounded-3xl flex flex-col justify-end overflow-hidden">
      {/* <div className="z-0 absolute top-0 left-0 right-0 bottom-0 bg-gradient-to-b from-white/0 to-white/20"></div> */}
      <img
        src={resources.image.asset.url}
        alt={imgalt}
        className="w-full h-full rounded-3xl absolute top-0 left-0 right-0 bottom-0 object-cover inline-block -z-[1] "
      />
      <div className=" w-full flex flex-col gap-2  p-6 z-10 h-fit">
        <Pill text={resources.downloads} />
        <div className="heading-three text-neutral-900">{resources.name}</div>
        <div className="flex text-neutral-600 items-center gap-1 body-one hover:underline ">
          {resources.buttonlabel}
          <ArrowRight size={24} className="text-neutral-600" />
        </div>
      </div>
    </section>
  );
};

export default ResourcesCard;
