import PageView from "../../components/pageView/PageView";
import WorkDone from "../../components/ui/WorkDone";
import restroX from "../../assets/image/work/restroX.png";
import restroXLogo from "../../assets/image/work/restroXLogo.png";
import booklifter from "../../assets/image/work/booklifter.png";
import booklifterLogo from "../../assets/image/work/booklifterLogo.png";
import trippybug from "../../assets/image/work/trippybug.png";
import trippybugLogo from "../../assets/image/work/trippybugLogo.png";
import homestay from "../../assets/image/work/homestay.png";
import homestayLogo from "../../assets/image/work/homestayLogo.png";
import everestbuzz from "../../assets/image/work/everestbuzz.png";
import everestbuzzLogo from "../../assets/image/work/everestbuzzLogo.png";
import meropadhai from "../../assets/image/work/meropadhai.png";
import meropadhaiLogo from "../../assets/image/work/meropadhaiLogo.png";
// import sizan from "../../assets/image/work/sizanportfolio.png";
// import sizanLogo from "../../assets/image/work/sizanportfolioLogo.png";

const WorkPage = () => {
  return (
    <PageView>
      {/* About Me Section */}
      <div className="text-left py-[64px]  ">
        <span className="text-brand-main caption-one ">Work.</span>
        <br />
        <span className="flex gap-[16px] heading-one text-neutral-800">
          Project I have Done
        </span>
        <div className=" text-center md:text-left justify-start body-one text-neutral-600">
          During my work experience, I had the opportunity to work with small
          and large groups of people, where I learnt many things from the bottom
          up.
        </div>
      </div>
      <div className="flex flex-col gap-[24px]">
        {/* <WorkDone
          projectName="Sizan Rana"
          projectDescription=" Portfolio Design for a Software Design."
          workList="UI/UX Design · Website Design"
          projectLogo={sizanLogo}
          projectImage={sizan}
          alt="Sizan Rana Homepage"
          projectLink="https://sizanrana.com"
        /> */}
        <WorkDone
          projectName="Mero Padhai"
          projectDescription=" Turn this IMPOSSIBLE to POSSIBLE with us because, padhai सम्भव छ!"
          workList="UI/UX Design"
          projectLogo={meropadhaiLogo}
          projectImage={meropadhai}
          alt="West Valley Home Page"
          projectLink="https://meropadhai.com/"
        />
        <WorkDone
          projectName="Everest Buzz"
          projectDescription="Everestbuzz is the best source for trekking and travel information in Nepal."
          workList="UI Design · UX Research · Documentation"
          projectLogo={everestbuzzLogo}
          projectImage={everestbuzz}
          alt="everest buzz Home Page"
          projectLink="https://everestbuzz.com/"
        />
        <WorkDone
          projectName="Mero Homestay"
          workList="UI Design · Research "
          projectDescription="MeroHomestay provides all the information you need to find the perfect homestay for your next trip."
          projectLogo={homestayLogo}
          projectImage={homestay}
          alt="Homestay Home Page"
          projectLink="https://merohomestay.com/"
        />
        <WorkDone
          projectName="TrippyBug"
          projectDescription="Trippybug, an idea evolved from travel enthusiastic fascinated with visiting and exploring lots of different genres."
          workList=" 
          UI/UX · Ecommerce · Documentation
          "
          projectLogo={trippybugLogo}
          projectImage={trippybug}
          alt="TrippyBug Home Page"
          projectLink="https://www.trippybug.com/"
        />
        <WorkDone
          projectName="Book Lifter"
          projectDescription="Book Lifter is a partnership-based library where user will have access to books from all over the world."
          workList=" 
          UI/UX · Prototyping · Documentation
          "
          projectLogo={booklifterLogo}
          projectImage={booklifter}
          alt="Book Lifter Logo"
          projectLink="https://booklifter.com/"
        />

        <WorkDone
          projectName="RestroX"
          workList=" 
          UI/UX · Prototyping · Research
          "
          projectDescription="Perform all the operations of your restaurant just by using a single app in RestroX."
          projectLogo={restroXLogo}
          projectImage={restroX}
          alt="RestroX Screen"
          projectLink="https://www.restrox.co/"
        />

        <span></span>
      </div>
    </PageView>
  );
};

export default WorkPage;
