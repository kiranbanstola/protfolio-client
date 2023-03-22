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
        <span className="text-brand-main caption-one ">Tools.</span>
        <p className="heading-one text-neutral-800">
          Tools I use for my daily work
        </p>
        <div className=" text-center md:text-left justify-start body-one text-neutral-600 mt-[24px]">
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
