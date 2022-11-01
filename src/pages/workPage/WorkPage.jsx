import WorkDone from "../../components/ui/WorkDone";
import { IconBoxMultiple6, IconExternalLink } from "@tabler/icons";

const WorkPage = () => {
  return (
    <div className="max-w-[1040px] mx-auto">
      {/* About Me Section */}
      <div className="text-left py-[64px]  ">
        <span className="text-secondary-main label-1-low ">Work.</span>
        <br />
        <span className="flex gap-[16px] display-2">
          Project I have Done
          <IconBoxMultiple6 className="text-secondary-dark" stroke={1.5} />
        </span>
        <div className=" text-center md:text-left  justify-start body-1-r text-neutral-700">
          During my work experience, I had the opportunity to work with small
          and large groups of people, where I learnt many things from the bottom
          up.
        </div>
      </div>
      <div className="flex flex-col gap-[24px]">
        <WorkDone
          imageUrl="./image/restroX.png"
          alt="Restrox logo"
          cardBackground="#FF9719"
          projectName="RestroX"
          projectDuration="Apr 2022 - Ongoing"
          projectSubtitle="Simplifying the Restaurant Managing Ecosystem."
          projectDesc="RestroX is an restaurant operating system gathered with high-end features link orders, billings, sales, inventory, staff, social media, accounting management and many more."
          chiplabelList={[
            "UI/UX ",
            "User Journey Map",
            "Prototyping",
            "Documentation",
          ]}
          platform="Web | Android | iOS"
          projectLink="https://www.restrox.co/"
          linkIcon={<IconExternalLink size={16} stroke={1.5} />}
          linkName="restrox.co"
        />
        <hr />
        <WorkDone
          imageUrl="./image/booklifterscreen.png"
          alt="Book Lifter Logo"
          cardBackground="#E4E4DA"
          chiplabelList={[
            "UI/UX",
            "User Journey Map",
            "Documentation",
            "UX Research",
          ]}
          projectName="Book Lifter"
          projectDuration="Jun 2022 - Aug 2022"
          projectSubtitle="Creating a Marketplace to Buy, Sell and Rent Books."
          projectDesc="Book Lifter is a partnership-based library which includes the cooperation of about 50,000 librarians and users who will have access to books from all over the world."
          platform="Web | Android | iOS"
          projectLink="https://www.booklifter.com/"
          linkIcon={<IconExternalLink size={16} stroke={1.5} />}
          linkName="booklifter.com"
        />
        <hr />
        <WorkDone
          imageUrl="./image/harnessscreen.png"
          alt="Harness Zipline image"
          cardBackground="#FBA823"
          chiplabelList={["Website Design", "Prototyping"]}
          projectName="Harness Zipline"
          projectDuration="Jun 2022"
          projectSubtitle="Designing a Website for Adventure Organization."
          projectDesc="Harness Zipline and Adventure Resort is one of the desirable place as the resort offers the world's second-largest Zipline it can give some blissful experience."
          platform="Website"
        />
        <hr />
        <WorkDone
          imageUrl="./image/saccos.png"
          alt="SACCOS image"
          cardBackground="#FBA823"
          chiplabelList={[
            "UI Design",
            "Wireframing",
            "User Journey Map",
            "Prototyping",
          ]}
          projectName="SACCOS App"
          projectDuration="Apr 2022 - May 2022 "
          projectSubtitle="Simplify your Daily Transaction Details."
          projectDesc="SACCOS Application in designed to keep the record of the daily transaction digitally."
          platform="Android | iOS"
        />
        <hr />
        <WorkDone
          imageUrl="./image/ordering.png"
          alt="Ordering Logo"
          cardBackground="#407C87"
          chiplabelList={["UI Designing", "Wireframing", "Prototyping"]}
          projectName="Online Ordering App"
          projectDuration="Jan 2022 - Feb 2022"
          projectSubtitle="Design a Marketplace to order Chocolate."
          projectDesc="Online Ordering App for ..."
          platform="Android"
        />
        <hr />
        <WorkDone
          imageUrl="./image/aasscreen.png"
          alt="Automatic Attendance System"
          cardBackground="#0160E7"
          chiplabelList={["UI Design", "Wireframing", "Prototyping"]}
          projectName="Automatic Attendance System"
          projectDuration="Dec 2021 - Jan 2022 "
          projectSubtitle="Keep Attendance Record Using Facial Recognition."
          projectDesc="AAS is a desktop based application which is used to keep record attendance with the help of face detection.It is specially designed to replace the currently prevailing manual attendance marking."
          platform="Desktop Application"
          projectLink="https://www.behance.net/gallery/139156787/Automatic-Attendance-System-UIUX-Design"
          linkIcon={<IconExternalLink size={16} stroke={1.5} />}
          linkName="Case Study"
        />
      </div>
    </div>
  );
};

export default WorkPage;
