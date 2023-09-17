import PageView from "../../components/pageView/PageView";
import WorkDone from "../../components/ui/WorkDone";
import restroX from "../../assets/image/work/restroX.png";
import restroXLogo from "../../assets/image/work/restroXLogo.png";
import booklifter from "../../assets/image/work/booklifter.png";
import booklifterLogo from "../../assets/image/work/booklifterLogo.png";
// import trippybug from "../../assets/image/work/trippybug.png";
// import trippybugLogo from "../../assets/image/work/trippybugLogo.png";
// import homestay from "../../assets/image/work/homestay.png";
// import homestayLogo from "../../assets/image/work/homestayLogo.png";
import everestbuzz from "../../assets/image/work/everestbuzz.png";
import everestbuzzLogo from "../../assets/image/work/everestbuzzLogo.png";
import meropadhai from "../../assets/image/work/meropadhai.png";
import meropadhaiLogo from "../../assets/image/work/meropadhaiLogo.png";
import edgetrackerLogo from "../../assets/image/work/edgetrackerlogo.png";
import edgetracker from "../../assets/image/work/edgetracker.png";
import CaseStudyCard from "../../components/ui/CaseStudyCard";
import SectionTitle from "../../components/ui/SectionTitle";

const WorkPage = () => {
  return (
    <PageView>
      <SectionTitle
        title="Project I have Done"
        description="During my work experience, I had the opportunity to work with small
      and large groups of people, where I learnt many things from the bottom
      up."
      />

      <div className="flex flex-col gap-[24px]">
        {/* Sainty components */}
        <CaseStudyCard />

        {/* Project Card */}

        <WorkDone
          projectName="Edge Tracker"
          projectDescription=" Edge Tracker is a powerful platform for traders to control their trading activities, improve results, and make data-driven decisions."
          workList="Web App · Landing Page "
          workYear="2023"
          projectLogo={edgetrackerLogo}
          projectImage={edgetracker}
          alt="Edge Tracker Home Page"
          buttontype={"disablebutton"}
          buttonlabel="Ongoing Project"
        />
        {/* <WorkDone
          projectName="Mero Padhai"
          projectDescription=" Turn this IMPOSSIBLE to POSSIBLE with us because, padhai सम्भव छ!"
          workList="Web App · Mobile App "
          workYear="2022 - Current"
          projectLogo={meropadhaiLogo}
          projectImage={meropadhai}
          alt="West Valley Home Page"
          projectLink="https://meropadhai.com/"
          buttontype={"secondarybutton"}
          buttonlabel="View Project"
        />
        <WorkDone
          projectName="Everest Buzz"
          projectDescription="Everestbuzz is the best source for trekking and travel information in Nepal."
          workList="Mobile App · Web App"
          workYear="2022"
          projectLogo={everestbuzzLogo}
          projectImage={everestbuzz}
          alt="everest buzz Home Page"
          projectLink="https://everestbuzz.com/"
          buttontype={"secondarybutton"}
          buttonlabel="View Project"
        /> */}
        {/* <WorkDone
          projectName="Mero Homestay"
          projectDescription="MeroHomestay provides all the information you need to find the perfect homestay for your next trip."
          workList="Website Design "
          workYear="2022"
          projectLogo={homestayLogo}
          projectImage={homestay}
          alt="Homestay Home Page"
          projectLink="https://merohomestay.com/"
          buttontype={"secondarybutton"}
          buttonlabel="View Project"
        /> */}
        {/* <WorkDone
          projectName="TrippyBug"
          projectDescription="Trippybug, an idea evolved from travel enthusiastic fascinated with visiting and exploring lots of different genres."
          workList=" 
          Website Design
          "
          workYear="2022"
          projectLogo={trippybugLogo}
          projectImage={trippybug}
          alt="TrippyBug Home Page"
          projectLink="https://www.trippybug.com/"
          buttontype={"secondarybutton"}
          buttonlabel="View Project"
        /> */}
        <WorkDone
          projectName="Book Lifter"
          projectDescription="Book Lifter is a partnership-based library where user will have access to books from all over the world."
          workList=" 
          Mobile App · Web App
          "
          workYear="2022"
          projectLogo={booklifterLogo}
          projectImage={booklifter}
          alt="Book Lifter Logo"
          projectLink="https://booklifter.com/"
          buttontype={"secondarybutton"}
          buttonlabel="View Project"
        />
        <WorkDone
          projectName="RestroX"
          workList=" 
          Mobile App · Web App · Landing Page
          "
          workYear="2022"
          projectDescription="Perform all the operations of your restaurant just by using a single app in RestroX."
          projectLogo={restroXLogo}
          projectImage={restroX}
          alt="RestroX Screen"
          projectLink="https://www.restrox.co/"
          buttontype={"secondarybutton"}
          buttonlabel="View Project"
        />
      </div>
    </PageView>
  );
};

export default WorkPage;
