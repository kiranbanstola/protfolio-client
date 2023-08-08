// import { useNavigate } from "react-router-dom";
import profile from "../../../assets/image/about/aboutMe/profile.webp";
// import MyButton from "../../../components/ui/MyButton";
import arrow from "../../../assets/svg/arrow4.svg";
import line1 from "../../../assets/svg/line2.svg";
import camera from "../../../assets/svg/camera.svg";

const AboutMeSection = () => {
  // const navigate = useNavigate();

  return (
    <section>
      <div className="relative">
        {/* <div className="rotate-6 flex gap-[16px] absolute top-8 right-8">
          <img src={arrow} alt="arrow1" className="mt-[24px]" />
          <span className="callout text-[#FB923C]">Hello Friend Cafe</span>
        </div>
        <img
          src={line1}
          alt="arrow1"
          className=" h-[80px] absolute -top-[32px]"
        /> */}
        <img src={profile} alt="kiran thumbnail" className="w-full  " />
      </div>
      {/* <a
        href="https://www.instagram.com/bastola_kapil/"
        className="flex gap-[16px] items-center"
      >
        <img src={camera} alt="arrow1" className=" h-[32px]" />
        <span className="callout text-[#43463F]">@bastola_kapil</span>
      </a> */}
      <div className=" flex flex-col mt-[48px] gap-[16px]">
        <p className="heading-one text-neutral-800">
          Hi, I'm Kiran & I'm a Product Designer.
        </p>
        <div className="  text-center md:text-left tagline text-neutral-600 ">
          <p>
            Hi there, I'm Kiran Banstola, UX designer who is passionate about
            creating designs that not only look good, but also feel good to use
            and help create memorable and enjoyable experiences for users.
          </p>
          <br />
          <p>
            I am constantly learning and staying up to date on the latest design
            trends, and love to bring new ideas to the table. I am a strong
            believer in the power of collaboration and enjoy working with
            cross-functional teams to bring projects to life.
          </p>
        </div>
        {/* <div className="flex flex-row gap-[16px]">
          <MyButton type="secondarybutton" onClick={() => navigate("/resume")}>
            View Resume
          </MyButton>
          <MyButton type="primarybutton" onClick={() => navigate("/contact")}>
            Let's Connect
          </MyButton>
        </div> */}
      </div>
    </section>
  );
};

export default AboutMeSection;
