import { useNavigate } from "react-router-dom";
import WorkDone from "../../components/ui/WorkDone";
import Button from "../../components/ui/Button";
import { IconArrowBigRightLine, IconExternalLink } from "@tabler/icons";
import BlogCard from "../../components/ui/BlogCard";
import ExpertiseCard from "../../components/ui/ExpertiseCard";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="my-[160px]">
      {/* Hero Section */}
      <section className=" max-w-[700px]   ">
        <span className="display-2 text-neutral-800">
          <span> Hi! I am </span>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#F69521] via-[#F1532B]   to-[#C23C61] ">
            Kiran,
          </span>
          <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r  from-[#C23C61] via-[#F1532B] to-[#F69521]">
            Product Designer
          </span>
          <span> based on Nepal.</span>
        </span>
        <br />
        <span className="body-2-r text-neutral-600">
          With over 2 year of experience, have been working on different project
          building creative idea to solve problem. I want to help companies
          build products that are easy and enjoyable to use for there user.
        </span>
        <div className="pt-[48px]">
          <Button
            type="primary"
            icon={<IconArrowBigRightLine stroke={1.5} />}
            onClick={() => navigate("/about")}
          >
            Explore More
          </Button>
        </div>
      </section>

      {/* My Experties Section */}
      <section className=" w-full  my-[160px] ">
        <div className="text-left pt-[64px] ">
          <span className="text-secondary-main label-1-low">Expertise.</span>
          <p className="display-2">My Expertise</p>
          <span className="text-center md:text-left body-1-r text-neutral-600">
            I have had the honor to collaborate with clients. Below are some of
            the works I have been involved with in.
          </span>
          <div className="grid grid-rows-auto md:grid-cols:2 gap-y-[32px] my-[16px]">
            <ExpertiseCard />
            <ExpertiseCard />
            <ExpertiseCard />
            <ExpertiseCard />
          </div>
        </div>
      </section>

      {/* Recent Project Section */}
      <section className=" w-full  my-[160px] ">
        <div className="text-left pt-[64px] ">
          <span className="text-secondary-main label-1-low">Works.</span>
          <p className="display-2">My Recent Work</p>
          <span className="text-center md:text-left body-1-r text-neutral-600">
            I have had the honor to collaborate with clients. Below are some of
            the works I have been involved with in.
          </span>
          <div className=" grid gap-y-[32px] my-[16px]">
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
          </div>
        </div>
        <div className=" flex justify-center mt-[48px]">
          <Button type="secondaryborder" onClick={() => navigate("/works")}>
            Explore More Project...
          </Button>
        </div>
      </section>
      {/* Blog Section Section */}
      <section className=" w-full  my-[160px] ">
        <div className="text-left pt-[64px] ">
          <span className="text-secondary-main label-1-low">Blogs.</span>
          <p className="display-2">Recent Blog</p>
          <span className="text-center md:text-left body-1-r text-neutral-600">
            I have had the honor to collaborate with clients. Below are some of
            the works I have been involved with in.
          </span>
          <div className="grid grid-rows md:grid-cols-2 gap-[48px] mt-[32px]">
            <BlogCard
              blogLink="https://medium.com/@kiranbanstola/dont-forget-this-b5e51b16d197"
              chiplabelList={["UI/UX"]}
              blogTitle="Design that UI/UX Designer Forget to Design."
              blogDate="29 Oct, 2022"
              blogRead="4 min Read"
              blogDescription="Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde, tempore
          et earum natus iure delectus maxime, quis quam est maiores, corporis
          debitis! Iure at magni quis incidunt. Rem, adipisci illum."
            />
            <BlogCard
              blogLink="https://medium.com/@kiranbanstola/dont-forget-this-b5e51b16d197"
              chiplabelList={["UI/UX"]}
              blogTitle="Design that UI/UX Designer Forget to Design."
              blogDate="29 Oct, 2022"
              blogRead="4 min Read"
              blogDescription="Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde, tempore
          et earum natus iure delectus maxime, quis quam est maiores, corporis
          debitis! Iure at magni quis incidunt. Rem, adipisci illum."
            />
          </div>
        </div>

        <div className=" flex justify-center mt-[48px]">
          <Button type="secondaryborder" onClick={() => navigate("/blogs")}>
            Explore More blogs...
          </Button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
