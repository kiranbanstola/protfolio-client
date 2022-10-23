import { useNavigate } from "react-router-dom";
import ProjectDone from "../../components/card/ProjectDone";
import Button from "../../components/ui/Button";
import { IconArrowBigRightLine } from "@tabler/icons";
import "./HomePage.module.css";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="my-[160px]">
      {/* Hero Section */}
      <section className=" max-w-[700px]  ">
        <span className="display-2">
          <span className="text-neutral-800">Hello! I am </span>
          <span className="text-brand-primary">
            <u>Kiran Banstola,</u>
          </span>
          <span className="text-neutral-800"> a</span>
          <span className="text-brand-primary"> Product Designer </span>
          <span className="text-neutral-800">based on Nepal.</span>
          <br />
        </span>
        <span className="body-1 text-neutral-600">
          With over 2 year of experience, have been working on different project
          building creative idea to solve problem. I want to help companies
          build products that are easy and enjoyable to use for there user.
        </span>
        <div className="pt-[32px]">
          <Button
            type="primary"
            icon={<IconArrowBigRightLine />}
            onClick={() => navigate("/works")}
          >
            Explore More
          </Button>
        </div>
      </section>
      {/* Recent Project Section */}
      <section id="Work" className=" w-full  my-[160px] ">
        <div className="mb-[32px]">
          <h1> Recent Project </h1>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2  gap-[24px]">
          <ProjectDone
            imageUrl="./image/restroX.png"
            alt="Restrox logo"
            cardBackground="#FF9719"
            projectName="RestroX"
            myRole="UI Design"
            linkpath="https://www.restrox.co/"
          />

          <ProjectDone
            imageUrl="./image/booklifter.png"
            alt="Book Lifter Logo"
            cardBackground="#E4E4DA"
            projectName="Book Lifter"
            myRole="UI Design | UX Research"
            linkpath="https://www.booklifter.com"
          />
        </div>
        <div className=" flex justify-center mt-[48px]"></div>
      </section>
    </div>
  );
};

export default HomePage;
