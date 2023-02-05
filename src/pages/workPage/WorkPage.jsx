import PageView from "../../components/pageView/PageView";
import WorkDone from "../../components/ui/WorkDone";
import aasscreen from "../../assets/image/work/aasscreen.png";
import restroX from "../../assets/image/work/restroX.png";
import booklifterscreen from "../../assets/image/work/booklifterscreen.png";
import trippybug from "../../assets/image/work/trippybug.png";
import harnessscreen from "../../assets/image/work/harnessscreen.png";
import ordering from "../../assets/image/work/ordering.png";
import homestay from "../../assets/image/work/homestay.png";
import everestbuzz from "../../assets/image/work/oldpokharabuzz.png";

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
        <WorkDone
          projectName="Everest Buzz"
          projectDescription="Everestbuzz is the best source for trekking and travel information in Nepal. We specialize in providing custom itineraries, tips and information to make your trip the best it can be."
          workList="UI Design · UX Research · Documentation"
          imageUrl={everestbuzz}
          alt="everest buzz Home Page"
          projectLink="https://everestbuzz.com/"
        />
        <WorkDone
          projectName="Mero Homestay"
          workList="UI Design · Research "
          projectDescription="MeroHomestay provides all the information you need to find the perfect homestay for your next trip. You can search for homestays by location, amenities, and price, and read reviews from previous guests to help you make your decision."
          imageUrl={homestay}
          alt="Homestay Home Page"
          projectLink="https://merohomestay.com/"
        />
        <WorkDone
          projectName="TrippyBug"
          projectDescription="Trippybug, an idea evolved from travel enthusiastic fascinated with visiting and exploring lots of different genres, this site took a time lap to create a variety in one place, designing an effortless alternative and pathways minimise to maximise things showcasing prices, products, possibilities for those visiting us. Trippybug says, give us the chance to unload all the minute baggage of every travel buddy and rely on us on tickets and beautiful discounts and stories and ideas about several destinations."
          workList=" 
          UI/UX · Ecommerce · Documentation
          "
          imageUrl={trippybug}
          alt="TrippyBug Home Page"
          projectLink="https://www.trippybug.com/"
        />
        <WorkDone
          projectName="Book Lifter"
          projectDescription="Book Lifter is a partnership-based library which includes the cooperation of about 50,000 librarians and users who will have access to books from all over the world. Readers will have access to a wide selection of their favorite books all in one platform."
          workList=" 
          UI/UX · Prototyping · Documentation
          "
          imageUrl={booklifterscreen}
          alt="Book Lifter Logo"
          projectLink="https://booklifter.com/"
        />

        <WorkDone
          projectName="RestroX"
          workList=" 
          UI/UX · Prototyping · Research
          "
          projectDescription="RestroX is an ultimate restaurant operating system gathered with high-end features compacted all in one app. It brings together a varied range of services from integrated online ordering to tracking of inventory, managing your staff and business reports, automated inventory, and a cloud-based system. Most businesses use a computer terminal, coupled with the POS software, in order to ease the process of managing everyday operations and sales transactions, and RestroX is the system that will provide all of these features in one single app or system."
          imageUrl={restroX}
          alt="RestroX Screen"
          projectLink="https://www.restrox.co/"
        />

        <WorkDone
          projectName="Harness Zipline"
          projectWork=" 
          Website Design· Research
          "
          imageUrl={harnessscreen}
          alt="HarnessScreen"
        />
        <WorkDone
          projectName="Online Ordering App"
          projectWork=" 
          UI/UX · Case Study · Personal Project
          "
          imageUrl={ordering}
          alt="Ordering Logo"
        />

        <WorkDone
          projectName="Automatic Attendance System"
          projectWork=" 
          UI/UX · College Project"
          imageUrl={aasscreen}
          alt="AAS Screen"
        />
        <span></span>
      </div>
    </PageView>
  );
};

export default WorkPage;
