import WorkDone from "../../../components/ui/WorkDone";
import edgetrackerLogo from "../../../assets/image/work/edgetrackerlogo.png";
import edgetracker from "../../../assets/image/work/edgetracker.png";
import meropadhai from "../../../assets/image/work/meropadhai.png";
import meropadhaiLogo from "../../../assets/image/work/meropadhaiLogo.png";
import MyButton from "../../../components/ui/MyButton";
import { useNavigate } from "react-router-dom";
import SectionTitle from "../../../components/ui/SectionTitle";

const RecentProjectSection = () => {
  const navigate = useNavigate();

  return (
    <section className=" w-full  my-[120px] ">
      <SectionTitle
        title="My Recent Work"
        description="I am fortunate to have had the opportunity to work with clients on
        various projects. Some of my recent work includes..."
      />
      <div className="flex flex-col my-[48px] gap-[16px]">
        <WorkDone
          projectName="Edge Tracker"
          projectDescription=" Edge Tracker is a powerful platform for traders to control their trading activities, improve results, and make data-driven decisions."
          workList="Web App · Landing Page "
          workYear="2023"
          projectLogo={edgetrackerLogo}
          projectImage={edgetracker}
          alt="Edge Tracker Home Page"
          buttontype={"disablebutton"}
          buttonlabel="Ongoing Project"
        />
        <WorkDone
          projectName="Mero Padhai"
          projectDescription=" Turn this IMPOSSIBLE to POSSIBLE with us because, padhai सम्भव छ!"
          workList="Web App · Mobile App "
          workYear="2022 - Current"
          projectLogo={meropadhaiLogo}
          projectImage={meropadhai}
          alt="West Valley Home Page"
          projectLink="https://meropadhai.com/"
          buttontype={"secondarybutton"}
          buttonlabel="View Project"
        />
      </div>
      <span className=" flex justify-center mt-[48px]">
        <MyButton type="primarybutton" onClick={() => navigate("/works")}>
          Explore More...
        </MyButton>
      </span>
    </section>
  );
};

export default RecentProjectSection;
