import ProjectDone from "../../components/card/ProjectDone";
import Reviews from "../../components/card/Reviews";

const WorkPage = () => {
  return (
    <div className="max-w-[1040px] mx-auto">
      {/* About Me Section */}
      <div className=" flex text-left pt-20 pb-10 gap-[20px]">
        <h2> Work</h2>
        <p1-body>4</p1-body>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
        <ProjectDone
          imageUrl="./image/restroX.png"
          alt="Restrox logo"
          cardBackground="#F9FBF6"
          projectName="RestroX"
          myRole="UI Design"
          linkpath="https://www.demo.restrox.co"
        />

        <ProjectDone
          imageUrl="./image/booklifter.png"
          alt="Book Lifter Logo"
          cardBackground="#E4E4DA"
          projectName="Book Lifter"
          myRole="UI Design | UX Research"
          linkpath="https://www.booklifter.com"
        />
        <ProjectDone
          imageUrl="./image/harness.png"
          alt="Book Lifter Logo"
          cardBackground="#1A5733"
          projectName="Harness Zipline"
          myRole="Website Design"
        />
        <ProjectDone
          projectName="Coming Soon"
          myRole=""
          cardBackground="#727272"
        />
      </div>

      {/* Reviews Section */}
      <div className="text-left pt-20 pb-10">
        <h2>Reviews</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-col-2 gap-10">
        <Reviews />
      </div>
    </div>
  );
};

export default WorkPage;
