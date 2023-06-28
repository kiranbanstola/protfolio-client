import { useNavigate } from "react-router-dom";
import profile from "../../assets/image/about/aboutMe/profilenew.png";
import PageView from "../pageView/PageView";
import MyButton from "../ui/MyButton";

const AboutMeSection = () => {
  const navigate = useNavigate();

  return (
    <PageView>
      <div className="flex flex-col md:flex-row items-center gap-[48px] pt-[64px] lg:justify-between">
        <div className="md:w-5/12">
          <img src={profile} alt="kiran thumbnail" />
        </div>
        <div className=" md:w-7/12 flex flex-col gap-[16px]">
          <p className="heading-one text-neutral-800">Hi, I am Kiran</p>
          <div className="  text-center md:text-left body-one text-neutral-600 ">
            <p>
              Hi there, I'm Kiran Banstola, UX designer who is passionate about
              creating designs that not only look good, but also feel good to
              use and help create memorable and enjoyable experiences for users.
            </p>
            <br />
            <p>
              I am constantly learning and staying up to date on the latest
              design trends, and love to bring new ideas to the table. I am a
              strong believer in the power of collaboration and enjoy working
              with cross-functional teams to bring projects to life.
            </p>
          </div>
          {/* <div className="flex flex-row gap-[16px]">
            <MyButton
              type="secondarybutton"
              onClick={() => navigate("/resume")}
            >
              View Resume
            </MyButton>
            <MyButton type="primarybutton" onClick={() => navigate("/contact")}>
              Let's Connect
            </MyButton>
          </div> */}
        </div>
      </div>
    </PageView>
  );
};

export default AboutMeSection;
