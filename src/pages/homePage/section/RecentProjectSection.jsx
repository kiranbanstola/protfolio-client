import WorkDone from "../../../components/ui/WorkDone";
import everestbuzz from "../../../assets/image/work/everestbuzz.png";
import everestbuzzLogo from "../../../assets/image/work/everestbuzzLogo.png";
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
          projectName="Mero Padhai"
          projectDescription=" Turn this IMPOSSIBLE to POSSIBLE with us because, padhai सम्भव छ!"
          workList="UI/UX Design"
          projectLogo={meropadhaiLogo}
          projectImage={meropadhai}
          alt="West Valley Home Page"
          projectLink="https://meropadhai.com/"
          buttonlabel="View Project"
        />
        <WorkDone
          projectName="Everest Buzz"
          projectDescription="Everestbuzz is the best source for trekking and travel information in Nepal."
          workList="UI Design · UX Research · Documentation"
          projectLogo={everestbuzzLogo}
          projectImage={everestbuzz}
          alt="everest buzz Home Page"
          projectLink="https://everestbuzz.com/"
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
