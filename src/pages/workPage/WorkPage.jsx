import PageView from "../../components/pageView/PageView";
import WorkDone from "../../components/ui/WorkDone";
import aasscreen from "../../assets/image/work/aasscreen.png";
import restroX from "../../assets/image/work/restroX.png";
import booklifterscreen from "../../assets/image/work/booklifterscreen.png";
import trippybug from "../../assets/image/work/trippybug.png";
import harnessscreen from "../../assets/image/work/harnessscreen.png";
import ordering from "../../assets/image/work/ordering.png";
import homestay from "../../assets/image/work/homestay.png";
import pokharabuzz from "../../assets/image/work/pokharabuzz.png";

const WorkPage = () => {
  return (
    <PageView>
      {/* About Me Section */}
      <div className="text-left py-[64px]  ">
        <span className="text-brand-main label-1-low ">Work.</span>
        <br />
        <span className="flex gap-[16px] display-2 text-neutral-800">
          Project I have Done
        </span>
        <div className=" text-center md:text-left  justify-start body-1-r text-neutral-600">
          During my work experience, I had the opportunity to work with small
          and large groups of people, where I learnt many things from the bottom
          up.
        </div>
      </div>
      <div className="grid grid-rows-1 md:grid-cols-2  gap-[16px]">
        <WorkDone
          cardBackground="#16222A"
          projectName="Pokhara Buzz"
          projectWork="UI Design · Research · Documentation"
          imageUrl={pokharabuzz}
          alt="Pokharabuzz Home Page"
          projectLink="https://pokharabuzz.com/"
        />
        <WorkDone
          cardBackground="#136207"
          projectName="Mero Homestay"
          projectWork="UI Design · Research "
          imageUrl={homestay}
          alt="Homestay Home Page"
          projectLink="https://merohomestay.com/"
        />
        <WorkDone
          cardBackground="#ED881C"
          projectName="TrippyBug"
          projectWork=" 
          UI/UX · Ecommerce · Documentation
          "
          imageUrl={trippybug}
          alt="TrippyBug Home Page"
          projectLink="https://www.trippybug.com/"
        />
        <WorkDone
          cardBackground="#ED1C24"
          projectName="Book Lifter"
          projectWork=" 
          UI/UX · Prototyping · Documentation
          "
          imageUrl={booklifterscreen}
          alt="Book Lifter Logo"
          projectLink="https://booklifter.com/"
        />

        <WorkDone
          cardBackground="#ED1C57"
          projectName="RestroX"
          projectWork=" 
          UI/UX · Prototyping · Research
          "
          imageUrl={restroX}
          alt="RestroX Screen"
          projectLink="https://www.restrox.co/"
        />

        <WorkDone
          cardBackground="#ED9D1C"
          projectName="Harness Zipline"
          projectWork=" 
          Website Design· Research
          "
          imageUrl={harnessscreen}
          alt="HarnessScreen"
        />
        <WorkDone
          cardBackground="#1CCEED"
          projectName="Online Ordering App"
          projectWork=" 
          UI/UX · Case Study · Personal Project
          "
          imageUrl={ordering}
          alt="Ordering Logo"
        />

        <WorkDone
          cardBackground="#1C73ED"
          projectName="Automatic Attendance System"
          projectWork=" 
          UI/UX · Case Study · Personal Project
          "
          imageUrl={aasscreen}
          alt="AAS Screen"
        />
        <span></span>
      </div>
    </PageView>
  );
};

export default WorkPage;
