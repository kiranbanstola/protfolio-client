import PageView from "../../components/pageView/PageView";
import { useNavigate } from "react-router-dom";
import WorkDone from "../../components/ui/WorkDone";
import Button from "../../components/ui/Button";
import { IconChevronRight, IconArrowNarrowRight } from "@tabler/icons";
import BlogCard from "../../components/ui/BlogCard";
import pokharabuzz from "../../assets/image/work/pokharabuzz.png";
import trippybug from "../../assets/image/work/trippybug.png";
// import ReviewCard from "../../components/ui/ReviewCard";
import ReviewSection from "../../components/ui/ReviewSection";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="my-[160px]">
      <PageView>
        {/* Hero Section */}
        <section className=" max-w-[580px]   ">
          <span className="display-2 text-neutral-800">
            <span> Hi! I am </span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#fd746c] to-[#ffd89b] ">
              Kiran,
            </span>
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r  from-[#ffd89b]  to-[#fd746c]">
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
              type="primarybutton"
              icon={<IconChevronRight stroke={1.5} />}
              onClick={() => navigate("/about")}
            >
              About Me.
            </Button>
          </div>
        </section>

        {/* Recent Project Section */}
        <section className=" w-full  my-[160px] ">
          <div className="text-left pt-[64px] ">
            <span className="text-brand-main label-1-low">Works.</span>
            <p className="display-2 text-neutral-800">My Recent Work</p>
            <span className="text-center md:text-left body-1-r text-neutral-600">
              I am fortunate to have had the opportunity to work with clients on
              various projects. Some of my recent work includes...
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
            <p className="body-1-r text-neutral-800">
              Want to see more of my work?
            </p>
            <span>
              <Button
                type="borderbutton"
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
            <span className="text-brand-main label-1-low">Blogs.</span>
            <p className="display-2 text-neutral-800">Recent Blog</p>
            <span className="text-center md:text-left body-1-r text-neutral-600">
              Exploring and sharing my thoughts, insights, and tutorials on
              design, development, case studies, and personal experiences
              through writing.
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
            <Button type="borderbutton" onClick={() => navigate("/blogs")}>
              Explore More blogs...
            </Button>
          </div>
        </section>

        {/* Review Section */}
        <section className=" w-full  my-[160px] ">
          <div className="text-left pt-[64px] ">
            <span className="text-brand-main label-1-low">Review.</span>
            <p className="display-2 text-neutral-800">
              Hear form the Client I have worked with.
            </p>

            <div className="grid grid-rows my-[48px] gap-[48px]">
              <ReviewSection />
            </div>
          </div>
        </section>
      </PageView>
    </div>
  );
};

export default HomePage;
