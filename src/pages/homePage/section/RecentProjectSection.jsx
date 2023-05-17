import WorkDone from "../../../components/ui/WorkDone";
import everestbuzz from "../../../assets/image/work/everestbuzz.png";
import everestbuzzLogo from "../../../assets/image/work/everestbuzzLogo.png";
import meropadhai from "../../../assets/image/work/meropadhai.png";
import meropadhaiLogo from "../../../assets/image/work/meropadhaiLogo.png";
import MyButton from "../../../components/ui/MyButton";
import { useNavigate } from "react-router-dom";

const RecentProjectSection = () => {
  const navigate = useNavigate();

  return (
    <section className=" w-full  my-[160px] ">
      <div className="text-left pt-[64px] ">
        <span className="text-brand-main caption-one">Works.</span>
        <p className="heading-one text-neutral-800">My Recent Work</p>
        <span className="body-one text-center md:text-left text-neutral-600">
          I am fortunate to have had the opportunity to work with clients on
          various projects. Some of my recent work includes...
        </span>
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
      </div>
      <span className=" flex justify-center mt-[48px]">
        <MyButton type="borderbutton" onClick={() => navigate("/works")}>
          Explore More...
        </MyButton>
      </span>
    </section>
  );
};

export default RecentProjectSection;
