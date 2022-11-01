import TiltComponent from "../../components/card/TiltComponent";

const AboutMeSection = () => {
  return (
    <div>
      <div className="text-left pt-[64px] ">
        <span className="text-secondary-main label-1-low">About.</span>
        <p className="display-2">About Kiran Banstola</p>
      </div>
      <div className="flex flex-col md:flex-row items-center gap-[48px] lg:justify-between">
        <div className=" md:w-7/12 text-center md:text-left  justify-start body-1-r text-neutral-700">
          I'm a User Interface Designer currently living in Nepal. My aim is to
          design the interface such that it focuses more on the user and
          involves the user in providing feedback so that the user receives a
          high-quality product to address the problem they are now experiencing.
        </div>
        <div className="md:w-5/12">
          <TiltComponent
            className=""
            imageUrl={"image/Card.png"}
            alt="Kiran Bantola Image"
          />
        </div>
      </div>
    </div>
  );
};

export default AboutMeSection;
