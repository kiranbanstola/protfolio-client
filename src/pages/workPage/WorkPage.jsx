import ProjectDone from "../../components/card/ProjectDone";
// import Pills from "../../components/card/Pills";
const WorkPage = () => {
  return (
    <div className="max-w-[1040px] mx-auto">
      {/* About Me Section */}
      <div className="text-left pt-20 pb-10">
        <h2>Project I have Worked On</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-2 gap-10">
        <ProjectDone
          projectName={"Restrox"}
          platform="Web"
          myRole="UI Designing"
          time={"Q2 2022 -Ongoing"}
        />

        <ProjectDone
          projectName={"Book Lifter"}
          platform="Web, Mobile"
          myRole="UI Designing"
          time={"Q3 2022-Completed"}
        />
      </div>
    </div>
  );
};

export default WorkPage;
