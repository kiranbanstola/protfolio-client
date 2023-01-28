import CircleEffect from "../../components/circleEffect/CircleEffect";
import figma from "../../assets/image/about/toolsUsed/figma.png";
import notion from "../../assets/image/about/toolsUsed/notion.png";
import figjam from "../../assets/image/about/toolsUsed/figjam.png";
import maze from "../../assets/image/about/toolsUsed/maze.png";
import xd from "../../assets/image/about/toolsUsed/xd.png";

const ToolUsedSection = () => {
  return (
    <div>
      <div className="text-left py-[64px]  ">
        <span className="text-brand-main label-1-low ">Tools.</span>
        <p className="display-2 text-neutral-800">Things I use in life.</p>
        <div className=" text-center md:text-left  justify-start body-1-r text-neutral-600">
          Tools that I use for my daily works from Requirement Gathering,
          Brainstroming, Interviewing, Survey, Wireframing, Prototyping.
        </div>
      </div>
      <div className="gap-10 pt-[40px]">
        <div className=" w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 items-center justify-center gap-6 ">
          <CircleEffect
            name="Figma|Figma|Figma|"
            imageUrl={figma}
            imageClassName="w-[40px]  "
            rotateValue={20}
          />
          <CircleEffect
            name="Notion|Notion|"
            imageUrl={notion}
            imageClassName="w-[40px] "
            rotateValue={26}
          />
          <CircleEffect
            name="FigJam|FigJam|"
            imageUrl={figjam}
            imageClassName="w-[50px] "
            rotateValue={26}
          />
          <CircleEffect
            name="Maze|Maze|Maze|"
            imageUrl={maze}
            imageClassName="w-[50px] "
            rotateValue={24}
          />
          <CircleEffect
            name="XD|XD|XD|"
            imageUrl={xd}
            imageClassName="w-[40px] "
            rotateValue={40}
          />
        </div>
      </div>
    </div>
  );
};

export default ToolUsedSection;
