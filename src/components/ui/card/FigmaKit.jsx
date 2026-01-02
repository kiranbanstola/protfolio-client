// FigmaKit.jsx
import { ArrowUpRight, User } from "@phosphor-icons/react";
import MyButton from "../MyButton";

const FigmaKit = ({ resources, imgalt }) => {
  return (
    <section className="flex flex-col gap-4 p-4 bg-white shadow-md rounded-[40px] ">
      <img
        src={resources.image.asset.url}
        alt={imgalt}
        className=" rounded-[24px]  h-[260px] top-0 left-0 right-0 bottom-0 object-cover inline-block z-0 shadow-md "
      />
      <div className=" w-full flex flex-row gap-2 px-2 items-center  z-20 h-fit">
        <div className="flex flex-col w-full gap-2">
          <div className="heading-three font-display text-neutral-900">
            {resources.name}
          </div>
          <div className="body-one text-end flex flex-row items-center gap-2 text-nowrap text-neutral-600">
            <User size={20} />
            {resources.downloads} used this file
          </div>
        </div>
        {/* <MyButton
          type="secondarybutton"
          icon={<ArrowUpRight size={20} weight="bold" />}
        /> */}
      </div>
    </section>
  );
};

export default FigmaKit;
