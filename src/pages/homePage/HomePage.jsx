import PageView from "../../components/pageView/PageView";
import { useNavigate } from "react-router-dom";
import WorkDone from "../../components/ui/WorkDone";
import Button from "../../components/ui/Button";
import { IconChevronRight } from "@tabler/icons";
import BlogCard from "../../components/ui/BlogCard";
import homestay from "../../assets/image/work/homestay.png";
import homestayLogo from "../../assets/image/work/homestayLogo.png";
import everestbuzz from "../../assets/image/work/everestbuzz.png";
import everestbuzzLogo from "../../assets/image/work/everestbuzzLogo.png";
import ReviewCard from "../../components/ui/ReviewCard";
import CircleEffect from "../../components/circleEffect/CircleEffect";
import myGif from "../../assets/gif/scroll.gif";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="my-[160px]">
      {/* <SEO
        title="Homepage"
        description="Welcome to my portfolio homepage"
        keywords="UI Design,UX Design, Web Design, Mobile Design, User Experience,User Interface,Interaction Design,
        Responsive Design,Wireframing,Prototyping,Design Systems,User Research,User Testing,Accessibility,UI/UX Portfolio,
        UI/UX Process,Design Thinking,Creative Problem Solving,Design Trends,UI/UX Designer in Nepal,UI/UX designer in Pokhara,
        Website Designer in Pokhara,Professional UIUX in Pokhara,Hire UI/UX designer"
      /> */}
      <PageView>
        {/* Hero Section */}
        <section className=" max-w-[580px]   ">
          <span className="display-one text-neutral-800">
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
          <span className="body-one text-neutral-600">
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
        {/*Circular Efferct Scroll Down*/}
        <div className="absolute top-[600px] right-[24px] sm:right-[48px] md:right-[96px] lg:right-[240px] ">
          <CircleEffect
            name="SCROLL DOWN SCROLL DOWN"
            imageUrl={myGif}
            imageClassName="w-[150px]"
            rotateValue={15}
          />
        </div>
        {/* Recent Project Section */}
        <section className=" w-full  my-[160px] ">
          <div className="text-left pt-[64px] ">
            <span className="text-brand-main caption-one">Works.</span>
            <p className="heading-one text-neutral-800">My Recent Work</p>
            <span className="body-one text-center md:text-left text-neutral-600">
              I am fortunate to have had the opportunity to work with clients on
              various projects. Some of my recent work includes...
            </span>
            <div className="flex flex-col my-[48px] gap-[16px]">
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
            </div>
          </div>
          <span className=" flex justify-center mt-[48px]">
            <Button type="borderbutton" onClick={() => navigate("/works")}>
              Explore More...
            </Button>
          </span>
        </section>
        {/* Blog Section Section */}
        <section className=" w-full  my-[160px] ">
          <div className="text-left pt-[64px] ">
            <span className="text-brand-main caption-one">Blogs.</span>
            <p className="heading-one text-neutral-800">Recent Blog</p>
            <span className="text-center md:text-left body-one text-neutral-600">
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
            <span className="text-brand-main caption-one">Review.</span>
            <p className="heading-one text-neutral-800">
              Kind words from the people who hired me.
            </p>

            <div className="mt-[40px] flex flex-row-1 md-flex-row-3 gap-[16px]  ">
              <div className="flex flex-row w-1/2 ">
                <ReviewCard
                  name="Fiverr Client"
                  country="Australia"
                  review="I had recently designed my portfolio with Kiran and was
                  impressed by his understanding of UI/UX principles and attention to
                  detail. His work showed a wide range of design talents as well as the
                  ability to create attractive, functional designs. Kiran clearly enjoys
                  his work and wants to deliver the best outcomes for his clients. I
                  highly recommended Kiran for any UI/UX design."
                  link="https://www.fiverr.com/kiranbanstola?public_mode=true"
                />
              </div>
              <div className="w-1/2">
                <ReviewCard
                  name="Upwork Client"
                  country="Australia"
                  review="High quality work, fast turnaround and great communication. Highly recommended."
                  link="https://www.upwork.com/freelancers/~014e14af4f0d472369"
                />
              </div>
            </div>
          </div>
        </section>
      </PageView>
    </div>
  );
};

export default HomePage;
