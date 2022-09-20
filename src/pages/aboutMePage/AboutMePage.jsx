import TiltComponent from "../../components/card/TiltComponent";
import WorkExperience from "../../components/card/WorkExperience";
import CircleText from "../../components/circleText/CircleText";

const AboutMePage = () => {
  return (
    <div className=" max-w-[1040px] mx-auto ">
      {/* About Me Section */}
      <div className="text-left pt-20 ">
        <h2>About Kiran Banstola</h2>
      </div>
      <div className=" flex justify-between items-center  max-w-[1040px] pt-10">
        <div className="max-w-[520px]">
          <p1-body>
            I'm a User Interface Designer currently living in Nepal. My aim is
            to design the interface such that it focuses more on the user and
            involves the user in providing feedback so that the user receives a
            high-quality product to address the problem they are now
            experiencing.
          </p1-body>
        </div>
        <div className="  max-w-[380px]">
          <TiltComponent
            imageUrl={"image/Card.png"}
            alt="Kiran Bantola Image"
          />
        </div>
      </div>
      {/* Work Experience Section */}
      <div className=" min-h-[450px] mx-auto  ">
        <div className="text-center pt-[250px] ">
          <h2>Work Experience</h2>
        </div>
        <div className=" flex items-center justify-between gap-5 mx-auto max-w-[1040px] pt-10">
          <div className="max-w-[520px]">
            <p1-body>
              During my work experience, I had the opportunity to work with
              small and large groups of people, where I learnt many things from
              the bottom up.
            </p1-body>
          </div>
          <div className=" max-w-[560px] justify-self-stretch  ">
            <WorkExperience
              imageUrl={"image/blacktech.png"}
              alt="blacktech Logo"
              companyName={"Black Tech."}
              position={"UI Designer"}
              workTime={"Mar, 2022 - Present"}
            />
            <WorkExperience
              //imageUrl={"image/blacktech.png"}
              //alt="Upwork Logo"
              companyName={"Freelance"}
              position={"UI Designer"}
              workTime={"Mar, 2021 - Present"}
            />
          </div>
        </div>
      </div>
      {/* Tools Section */}
      <div className="text-center pt-[250px] ">
        <h2>Tools I Use</h2>
      </div>
      <div className="   max-w-[1040px] pt-10">
        <CircleText toolName={"Figma"} imageUrl={"/image/figma.png"} />
      </div>

      {/* New Section */}
      <div className="text-center pt-[250px] ">
        <h2>XYZ</h2>
      </div>
      <div className="   max-w-[1040px] pt-10"></div>
    </div>
  );
};

export default AboutMePage;
