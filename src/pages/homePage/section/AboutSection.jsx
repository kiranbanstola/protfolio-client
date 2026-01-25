import { useEffect, useState } from "react";
import { Drawer } from "vaul";

import profile from "../../../assets/image/about/aboutimage.png";
import blacktech from "../../../assets/image/about/blacktechimage.png";
import enirman from "../../../assets/image/about/enirman.png";
import presentation from "../../../assets/image/about/presentation.png";
import techparva from "../../../assets/image/about/techparva.png";
import designtalk from "../../../assets/image/about/designtalk.png";
import WorkExperience from "../../../components/ui/card/WorkExperience";
import client from "../../../client";
import MyButton from "../../../components/ui/MyButton";
import SEOComponent from "../../../components/seo/SEOComponent";
import PageView from "../../../components/pageView/PageView";

const AboutSection = () => {
  const [open, setOpen] = useState(false);
  const [workopen, setWorkOpen] = useState(false);
  const [allwork, setallwork] = useState();

  useEffect(() => {
    client
      .fetch(
        `*[_type == "work"]{
          order,
          image{
            asset->{
              _id,
              url
            },
          },
          name,
          role,
          duration,
          description{
            overview[]{
              ...,
              _type == "block" => {
                ...,
              },
              type == "image" => {
                ...,
                asset->
              }
            },
          },
  
        }`,
      )
      .then((data) => {
        data.sort((a, b) => parseInt(b.order) - parseInt(a.order));

        // console.log(data);
        setallwork(data);
      })
      .catch(console.error);
  }, []);

  return (
    <PageView>
      <SEOComponent
        title="About - Kiran Banstola"
        description="Kiran is a self-taught Product Designer who blends creativity & strategy to craft memorable digital experience across diverse platforms & transforms ideas from 0 → 1 with precision and innovation."
      />

      <section className="max-w-[720px] mx-auto flex flex-col justify-center items-center gap-8 mt-20 text-center">
        <img
          src={profile}
          alt="kiran thumbnail"
          loading="lazy"
          className="drop-shadow-2xl w-[420px] -rotate-2"
        />
        {/* <p className="display-one">Hey!👋</p> */}
        {/* <p className="heading-one">I’m Kiran. Self-taught Product Designer.</p> */}

        <p className="tagline text-neutral-600">
          Journey from "how do I make this button look good?" to shipping UI
          that people actually use. Love collaborating with developers who don't
          mind my weird Figma comments.
        </p>
        <p className="tagline text-neutral-600">
          After endless iterations, feedback loops, and probably too much
          coffee, I've worked on 10+ products with amazing teams.{" "}
          <span className="texthighlight">
            Currently designing experience for Property Management System
          </span>{" "}
          for short-term rentals - think hosting property with less stress and
          more automation.
        </p>

        <div className=" flex gap-4">
          <Drawer.Root open={open} onOpenChange={setOpen}>
            <Drawer.Trigger>
              <MyButton text="Read Full Story" type="primarybutton" />
            </Drawer.Trigger>
            <Drawer.Portal>
              <Drawer.Overlay className="fixed inset-0 bg-white/[0.08] z-[80] backdrop-blur-2xl" />

              <Drawer.Content className="flex flex-col rounded-[40px] bg-white/80 h-[90%] overflow-clip  fixed bottom-8 top-8 left-0 right-0 outline-none z-[100] w-fit mx-auto ">
                <div className="flex flex-col max-w-[860px] mx-auto my-12 px-8 md:px-16 gap-10 text-left text-neutral-70 tagline overflow-y-scroll  ">
                  <p>
                    With an interest in Tech and Design,{" "}
                    <span className="texthighlight">
                      I was curious about how things work.
                    </span>{" "}
                    I started learning from YouTube and did some freelance
                    Graphics design and some Logos (Yes, by just tweaking some
                    fonts).
                  </p>
                  <p>
                    <span className="texthighlight">
                      I started my journey as an Intern @blacktech as UI Design.
                    </span>
                  </p>
                  <img
                    src={blacktech}
                    alt="blacktech thumbnail"
                    loading="lazy"
                    className="drop-shadow-2xl h-auto w-3/5"
                  />
                  <p>
                    I didn't have a Portfolio till 2022 (I mean a proper website
                    to showcase my works, Coming Soon Page for three months).
                    Then my friend encouraged me to have the portfolio and made
                    the landing page for me (Landing page with the portrait and
                    a cool effect).
                  </p>
                  <p>
                    After looking for a bunch of websites, I started to code
                    myself (not professionally, but yeah). Still trying my best
                    to connect with the users.
                  </p>
                  <p>
                    So yeah, as a designer, you must know coding, which is a
                    plus point knowing how the code works.
                  </p>
                  <img
                    src={presentation}
                    alt="presentation thumbnail"
                    loading="lazy"
                    className="drop-shadow-2xl h-auto w-3/5"
                  />
                  <p>
                    With Experience{" "}
                    <span className="texthighlight">
                      working for 9+ Products (Only three products have
                      succeeded, products that have made an impact on users).
                    </span>{" "}
                    I have worked on B2B and B2C products, from changing the
                    content to designing large-scale SAAS applications with a
                    proper Design Guideline.
                  </p>
                  <img
                    src={enirman}
                    alt="enirman thumbnail"
                    loading="lazy"
                    className="drop-shadow-2xl h-auto w-3/5"
                  />
                  <p>
                    During this time,{" "}
                    <span className="texthighlight">
                      I have been a team player with Developer, Stakeholder, and
                      Project Owner.
                    </span>
                  </p>
                  <p>
                    After realizing the potential for personal growth, I decided
                    that working for a product-based company would allow me to
                    make a meaningful impact and explore various design
                    possibilities.
                  </p>
                  <img
                    src={techparva}
                    alt="techparva thumbnail"
                    loading="lazy"
                    className="drop-shadow-2xl h-auto w-3/5"
                  />
                  <p>
                    Currently, I am working remotely as a Product Designer for
                    an Australian-Based company on a Property Management System.
                  </p>
                  <img
                    src={designtalk}
                    alt="designtalk thumbnail"
                    loading="lazy"
                    className="drop-shadow-2xl mb-16 h-auto w-3/5"
                  />
                  {/* <p>
                I am active on LinkedIn. You can connect with me for more
                updates and also if you need help regarding Interface Design, 👋
                let's connect!
              </p> */}
                </div>
              </Drawer.Content>
            </Drawer.Portal>
          </Drawer.Root>

          <Drawer.Root open={workopen} onOpenChange={setWorkOpen}>
            <Drawer.Trigger>
              <MyButton type="secondarybutton" text="Professional Experience" />
            </Drawer.Trigger>
            <Drawer.Portal>
              <Drawer.Overlay className="fixed inset-0 bg-white/[0.08] z-[80] backdrop-blur-2xl" />

              <Drawer.Content className="flex flex-col rounded-[40px] bg-white h-[90%] overflow-clip  fixed bottom-8 top-8 left-0 right-0 outline-none z-[100] w-fit mx-auto">
                <div className="flex flex-col max-w-[860px]  mx-auto my-12 px-8 md:px-16 gap-10 text-left text-neutral-70 tagline overflow-y-scroll  ">
                  {allwork &&
                    allwork.map((work) => (
                      <WorkExperience work={work} imgalt="your-alt-text" />
                    ))}
                </div>
              </Drawer.Content>
            </Drawer.Portal>
          </Drawer.Root>
        </div>
      </section>
    </PageView>
  );
};

export default AboutSection;
