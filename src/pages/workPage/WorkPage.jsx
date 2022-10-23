import WorkDone from "../../components/card/WorkDone";
import WorkExperience from "../../components/card/WorkExperience";
import Reviews from "../../components/card/Reviews";
import {
  IconBrandAndroid,
  IconBrandApple,
  IconBrandBehance,
  IconBoxMultiple6,
  IconWorldWww,
} from "@tabler/icons";

const WorkPage = () => {
  return (
    <div className="max-w-[1040px] mx-auto">
      {/* About Me Section */}
      <div className=" flex text-left pt-20 pb-10 gap-[20px]">
        <h1>Work</h1>
        <IconBoxMultiple6 stroke={1.5} />
      </div>
      <div className="grid grid-cols  gap-[24px]">
        <WorkDone
          imageUrl="./image/restroX.png"
          alt="Restrox logo"
          cardBackground="#FF9719"
          projectName="RestroX"
          chipText="UI Designing"
          iconweb={<IconWorldWww stroke={1.25} />}
          weblinkpath="https://www.restrox.co"
          iconandroid={<IconBrandAndroid stroke={1.25} />}
          androidlinkpath="https://play.google.com/store/apps/details?id=co.restrox.app"
          iconios={<IconBrandApple stroke={1.25} />}
          ioslinkpath="https://apps.apple.com/np/app/restrox-restaurant-system/id1611549881"
        />

        <WorkDone
          imageUrl="./image/booklifter.png"
          alt="Book Lifter Logo"
          cardBackground="#E4E4DA"
          projectName="Book Lifter"
          myRole="UI Design | UX Research"
          iconweb={<IconWorldWww stroke={1.25} />}
          weblinkpath="https://www.booklifter.com"
          iconandroid={<IconBrandAndroid stroke={1.25} />}
          androidlinkpath="https://play.google.com/store/apps/details?id=com.booklifter.app"
          iconios={<IconBrandApple stroke={1.25} />}
          ioslinkpath="https://apps.apple.com/np/app/restrox-restaurant-system/id1611549881"
        />
        <WorkDone
          imageUrl="./image/harness.png"
          alt="Book Lifter Logo"
          cardBackground="#1A5733"
          projectName="Harness Zipline"
          myRole="Website Design"
        />
        <WorkDone
          imageUrl="./image/Ordering.png"
          alt="Food Ordering"
          cardBackground="#1A5733"
          projectName="Online Ordering App"
          myRole="UI | UX Design"
        />
        <WorkDone
          imageUrl="./image/aas.png"
          alt="Automatic Attendance System"
          cardBackground="#0160E7"
          projectName="Automatic Attendance System"
          myRole="UI | UX Design"
          iconweb={<IconBrandBehance stroke={1.25} />}
          weblinkpath="https://www.behance.net/gallery/139156787/Automatic-Attendance-System-UIUX-Design"
        />
      </div>

      {/* Work Experience */}
      <div className="text-left pt-20 pb-10">
        <h1>Work Experience</h1>
      </div>
      <div className="grid grid-cols-1  gap-[8px]">
        <WorkExperience
          position={"UI/UX Designer"}
          companyName={"Black Tech."}
          jobType="Full-Time"
          workTime={"Mar, 2022 - Present"}
        />
        <WorkExperience
          position={"UI/UX Designer"}
          companyName={"Freelance"}
          jobType="Freelance"
          workTime={"Jan, 2021 - Present"}
        />
      </div>

      {/* Reviews Section */}
      <div className="text-left pt-20 pb-10">
        <h1>Reviews</h1>
      </div>
      <div className="grid grid-cols-2 md:grid-col-2 gap-10">
        <Reviews />
      </div>
    </div>
  );
};

export default WorkPage;
