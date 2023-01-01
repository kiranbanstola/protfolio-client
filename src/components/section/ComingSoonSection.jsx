import illustrationimage from "../../assets/image/comingsoon/comingsoon.png";
const ComingSoonSection = () => {
  return (
    <div className="flex flex-col md:flex-row py-[64px] items-center ">
      <span>
        <img
          src={illustrationimage}
          alt=""
          className="aspect-[7/5] max-w-[520px]"
        />
      </span>
      <div className="text-left   ">
        <span className="text-secondary-main label-1-low ">Coming Soon.</span>
        <p className="display-2">Follow me to get Notify when Published.</p>
      </div>
      <div className="gap-10 pt-[40px]">
        <div className=" w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 items-center justify-center gap-6 "></div>
      </div>
    </div>
  );
};

export default ComingSoonSection;
