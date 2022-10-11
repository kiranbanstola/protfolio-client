import TiltComponent from "../../components/card/TiltComponent";
import WorkExperience from "../../components/card/WorkExperience";
import CircleEffect from "../../components/circleEffect/CircleEffect";

const AboutMePage = () => {
  return (
    <div className=" max-w-[1040px] mx-auto">
      {/* About Me Section */}
      <div className="text-left pt-20 ">
        <h2>About Kiran Banstola</h2>
      </div>
      <div className=" grid row-auto md:grid-cols-2  items-center gap-10  lg:justify-between md:flex-row pt-10  ">
        <div className="text-center md:text-left m-[20px] justify-start ">
          <p1-body>
            I'm a User Interface Designer currently living in Nepal. My aim is
            to design the interface such that it focuses more on the user and
            involves the user in providing feedback so that the user receives a
            high-quality product to address the problem they are now
            experiencing.
          </p1-body>
        </div>
        <div className=" ">
          <TiltComponent
            className=""
            imageUrl={"image/Card.png"}
            alt="Kiran Bantola Image"
          />
        </div>
      </div>
      {/* Work Experience Section */}
      <div className=" min-h-[450px] mx-auto max-w-[1040px]   ">
        <div className="text-center pt-[250px] ">
          <h2>Work Experience</h2>
        </div>
        <div className=" grid row-auto md:grid-cols-2  items-center gap-10  md:justify-between md:flex-row pt-10">
          <div className="text-center md:text-left m-[20px] ">
            <p1-body>
              During my work experience, I had the opportunity to work with
              small and large groups of people, where I learnt many things from
              the bottom up.
            </p1-body>
          </div>
          <div>
            <WorkExperience
              imageUrl={"image/blacktech.png"}
              companyName={"Black Tech."}
              position={"UI Designer"}
              workTime={"Mar, 2022 - Present"}
              startDate={"Mar, 022"}
              endDate={"Present"}
            />
            <WorkExperience
              companyName={"Freelance"}
              position={"UI Designer"}
              startDate={"Jan, 2021"}
              endDate={"Present"}
            />
          </div>
        </div>
      </div>
      {/* Tools Section */}
      <div className="text-center pt-[250px] ">
        <h2>Daily Tools I Use</h2>
        <p1-body className="text-center">
          Tools that I use for my daily works from Requirement Gathering,
          Brainstroming, Interviewing, Wireframing, Prototyping.
        </p1-body>
      </div>
      <div className=" flex flex-col gap-10  max-w-[1040px] pt-10">
        <div className="flex justify-between">
          <CircleEffect
            name="Figma|Figma|Figma|"
            imageUrl="image/figma.png"
            imageClassName="h-[50px] "
            rotateValue={20}
          />
          <CircleEffect
            name="Notion|Notion|"
            imageUrl="image/notion.png"
            imageClassName="h-[50px] "
            rotateValue={26}
          />
          <CircleEffect
            name="FigJam|FigJam|"
            imageUrl="image/figjam.png"
            imageClassName="h-[50px] "
            rotateValue={26}
          />
        </div>
        <div className="flex justify-between mx-[200px] ">
          <CircleEffect
            name="Maze|Maze|Maze|"
            imageUrl="image/maze.png"
            imageClassName="h-[50px] "
            rotateValue={24}
          />
          <CircleEffect
            name="XD|XD|XD|"
            imageUrl="image/xd.png"
            imageClassName="h-[50px] "
            rotateValue={40}
          />
        </div>
      </div>

      {/* New Section */}
      {/* <div className="text-center pt-[250px] ">
        <h2>Awards</h2>
      </div>
      <div className="   max-w-[1040px] pt-10"></div>
      */}
    </div>
  );
};

export default AboutMePage;
