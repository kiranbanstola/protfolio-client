// FigmaKit.jsx
import { ArrowRight, Users } from "@phosphor-icons/react";

const FigmaKit = ({ resources, imgalt }) => {
  return (
    <section className="flex flex-col gap-4 ">
      <img
        src={resources.image.asset.url}
        alt={imgalt}
        className=" rounded-3xl  h-[320px] top-0 left-0 right-0 bottom-0 object-cover inline-block z-0 "
      />
      <div className=" w-full flex flex-row gap-2  z-20 h-fit">
        <div className="flex flex-col w-full">
          <div className="heading-four text-neutral-900">{resources.name}</div>
          <div className="flex text-neutral-600 items-center gap-1 body-two hover:underline ">
            {resources.buttonlabel}
            <ArrowRight size={24} className="text-neutral-600" />
          </div>
        </div>
        <div className="body-one text-end flex flex-row gap-2 text-nowrap text-neutral-900">
          <Users size={24} />
          {resources.downloads}
        </div>
      </div>
    </section>
  );
};

export default FigmaKit;
