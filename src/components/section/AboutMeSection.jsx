import TiltComponent from "../../components/card/TiltComponent";
import profile from "../../assets/image/about/aboutMe/profile.png";

const AboutMeSection = () => {
  return (
    <div>
      <div className="text-left pt-[64px] ">
        <span className="text-secondary-main label-1-low">About.</span>
        <p className="display-2">About Kiran Banstola</p>
      </div>
      <div className="flex flex-col md:flex-row items-center gap-[48px] lg:justify-between">
        <div className=" md:w-7/12 text-center md:text-left  justify-start body-1-r text-neutral-700">
          Hi there, I'm Kiran Banstola, a UX designer who is passionate about
          creating designs that not only look good, but also feel good to use
          and help create memorable and enjoyable experiences for users.I am
          constantly learning and staying up to date on the latest design trends
          and technologies, and love to bring new ideas to the table. I am a
          strong believer in the power of collaboration and enjoy working with
          cross-functional teams to bring projects to life.
        </div>
        <div className="md:w-5/12">
          <TiltComponent
            className=""
            imageUrl={profile}
            alt="Kiran Bantola Image"
          />
        </div>
      </div>
    </div>
  );
};

export default AboutMeSection;
