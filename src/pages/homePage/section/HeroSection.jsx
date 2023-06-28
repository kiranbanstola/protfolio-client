import profilepic from "../../../assets/image/herosection/pp.png";
// import MouseHover from "../../../components/ui/mouseHover/MouseHover";
const HeroSection = () => {
  return (
    <section className=" flex flex-col w-full mb-[240px]  gap-[8px]">
      <span className="display-one max-w-[580px] text-neutral-800">
        <span className="flex">
          <span> Hi! I am </span>
          <span className="gradiant-one ">&nbsp;Kiran,</span>
          <img
            src={profilepic}
            alt=" profile "
            className="h-[60px] aspect-square ml-[16px] hover:"
          />
        </span>
        <span className="gradiant-two ">Product Designer</span>
        <span> based on Nepal.</span>
      </span>
      {/* <MouseHover />; */}
      <span className="flex flex-row-reverse justify-between ">
        <span className="body-one  max-w-[580px] text-neutral-600">
          With over 2 year of experience, passionate about creating designs that
          not only look good, but also feel good to use and help create
          memorable and enjoyable experiences for users.
        </span>
      </span>
    </section>
  );
};

export default HeroSection;
