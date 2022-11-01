import CircleEffect from "../../components/circleEffect/CircleEffect";

const ToolUsedSection = () => {
  return (
    <div>
      <div className="text-left py-[64px]  ">
        <span className="text-secondary-main label-1-low ">Tools.</span>
        <p className="display-2">Daily Tools I Use</p>
        <div className=" text-center md:text-left  justify-start body-1-r text-neutral-700">
          Tools that I use for my daily works from Requirement Gathering,
          Brainstroming, Interviewing, Survey, Wireframing, Prototyping.
        </div>
      </div>
      <div className="gap-10 pt-[40px]">
        <div className=" w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 items-center justify-center gap-6 ">
          <CircleEffect
            name="Figma|Figma|Figma|"
            imageUrl="image/figma.png"
            imageClassName="w-[40px]  "
            rotateValue={20}
          />
          <CircleEffect
            name="Notion|Notion|"
            imageUrl="image/notion.png"
            imageClassName="w-[40px] "
            rotateValue={26}
          />
          <CircleEffect
            name="FigJam|FigJam|"
            imageUrl="image/figjam.png"
            imageClassName="w-[50px] "
            rotateValue={26}
          />
          <CircleEffect
            name="Maze|Maze|Maze|"
            imageUrl="image/maze.png"
            imageClassName="w-[50px] "
            rotateValue={24}
          />
          <CircleEffect
            name="XD|XD|XD|"
            imageUrl="image/xd.png"
            imageClassName="w-[40px] "
            rotateValue={40}
          />
        </div>
      </div>
    </div>
  );
};

export default ToolUsedSection;
