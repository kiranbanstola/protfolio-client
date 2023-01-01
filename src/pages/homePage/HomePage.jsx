import PageView from "../../components/pageView/PageView";
import { useNavigate } from "react-router-dom";
import WorkDone from "../../components/ui/WorkDone";
import Button from "../../components/ui/Button";
import { IconArrowBigRightLine, IconArrowNarrowRight } from "@tabler/icons";
import BlogCard from "../../components/ui/BlogCard";
import pokharabuzz from "../../assets/image/work/pokharabuzz.png";
import trippybug from "../../assets/image/work/trippybug.png";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="my-[160px]">
      <PageView>
        {/* Hero Section */}
        <section className=" max-w-[560px]   ">
          <span className="display-2 text-neutral-800">
            <span> Hi! I am </span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#ED9916] via-[#AC1DDB]   to-[#33ADFC] ">
              Kiran,
            </span>
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r  from-[#33ADFC] via-[#AC1DDB] to-[#ED9916]">
              Product Designer
            </span>
            <span> based on Nepal.</span>
          </span>
          <br />
          <span className="body-2-r text-neutral-600">
            With over 2 year of experience, passionate about creating designs
            that not only look good, but also feel good to use and help create
            memorable and enjoyable experiences for users.
          </span>
          <div className="pt-[48px]">
            <Button
              type="secondarybtn"
              icon={<IconArrowBigRightLine stroke={1.5} />}
              onClick={() => navigate("/about")}
            >
              Explore More
            </Button>
          </div>
        </section>

        {/* Recent Project Section */}
        <section className=" w-full  my-[160px] ">
          <div className="text-left pt-[64px] ">
            <span className="text-secondary-main label-1-low">Works.</span>
            <p className="display-2">My Recent Work</p>
            <span className="text-center md:text-left body-1-r text-neutral-600">
              I have had the honor to collaborate with clients. Below are some
              of the works I have been involved with in.
            </span>
            <div className="grid grid-rows-1 md:grid-cols-2 my-[48px]  gap-[16px]">
              <WorkDone
                cardBackground="#2C250F"
                projectName="Pokhara Buzz"
                projectWork="UI Design · Research · Documentation"
                imageUrl={pokharabuzz}
                alt="Pokharabuzz Home Page"
                projectLink="https://pokharabuzz.com/"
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
            </div>
          </div>
          <span className=" flex flex-col  justify-center mt-[48px]">
            <p className="heading-2-m text-neutral-800">
              Want to see more of my work?
            </p>
            <span>
              <Button
                type="secondarytext"
                icon={<IconArrowNarrowRight />}
                onClick={() => navigate("/works")}
              >
                Explore More
              </Button>
            </span>
          </span>
        </section>

        {/* Blog Section Section */}
        <section className=" w-full  my-[160px] ">
          <div className="text-left pt-[64px] ">
            <span className="text-secondary-main label-1-low">Blogs.</span>
            <p className="display-2">Recent Blog</p>
            <span className="text-center md:text-left body-1-r text-neutral-600">
              I have had the honor to collaborate with clients. Below are some
              of the works I have been involved with in.
            </span>
            <div className="grid grid-rows my-[48px] gap-[48px]">
              <BlogCard
                blogLink="https://medium.com/@kiranbanstola/building-a-strong-brand-identity-with-a-design-system-51a72e40ca05"
                chiplabelList={["Design System"]}
                blogTitle="Building a Strong Brand Identity with a Design System"
                blogDate="31 Dec, 2022"
                blogRead="3 min Read"
                blogDescription="Design system as the name tells, it is the set of components and pattern that is used to maintain the system design consistency."
              />
            </div>
          </div>

          <div className=" flex justify-center mt-[48px]">
            <Button type="secondaryborder" onClick={() => navigate("/blogs")}>
              Explore More blogs...
            </Button>
          </div>
        </section>
      </PageView>
    </div>
  );
};

export default HomePage;
