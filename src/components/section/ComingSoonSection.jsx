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
        <span className="text-secondary-main caption-one ">Coming Soon.</span>
        <p className="heading-two">Follow me to get Notify when Published.</p>
      </div>
    </div>
  );
};

export default ComingSoonSection;
