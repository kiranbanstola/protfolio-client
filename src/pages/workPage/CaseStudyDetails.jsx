import PageView from "../../components/pageView/PageView";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import client from "../../client.js";

// import HeadingImage from "./section/HeadingImage";
import AboutProject from "./section/AboutProject";
import Problem from "./section/Problem";
import Goal from "./section/Goal";
import Solution from "./section/Solution";
import Research from "./section/Research";
import Challenge from "./section/Challenge";
import Wireframe from "./section/Wireframe";
import UsabilityStudy from "./section/UsabilityStudy";
import Mockups from "./section/Mockups";
import Conclusion from "./section/Conclusion";
import Accessibility from "./section/Accessibility";
import Message from "./section/Message";
import CaseStudySkeleton from "../../components/skeletonLoading/CaseStudySkeleton";
// import ProgressBar from "../../components/ui/ProgressBar";

// import imageUrlBuilder from "@sanity/image-url";

// const builder = imageUrlBuilder(client);
// function urlFor(source) {
//   return builder.image(source);
// }

const CaseStudyDetails = () => {
  const [casestudyDetails, setCasestudyDetails] = useState(null);
  const { slug } = useParams();

  useEffect(() => {
    client
      .fetch(
        `*[slug.current == $slug]{
        slug,
        project{
          title,
          role,
          duration,
          teamdescription,
          mainImage{
            asset->{
              _id,
              url
            }
          },
        },
          

        projectintro{
          overview,
          body[]{
            ...,
            _type == "block" => {
              ...,
            },
            type == "image" => {
              ...,
              asset->
            }
          },
          led,
          introImage{
            asset->{
              _id,
              url
            }
          },
        },


        projectlink{
          wlink,
          alink,
          ilink,
        },


        problem {
          overview,
          problemimage[]{
            image{
              asset-> {
                _id,
                url
              }
            },
          },
        },


        goal {
          overview,
          successmetrics[] {
            heading,  
            description,
          },
        },
          
        
        solution {
          overview,
          solutionimage[]{
            image{
              asset-> {
                _id,
                url
              }
            },
          },
        },

        
        research {
          overview,
          userInterview {
            description,
            outcome[] {
              image{
                asset-> {
                  _id,
                  url
                }
              },
            }
          },
          persona {
            description,
            details[] {
              image {
                asset->{
                  _id,
                  url
                }
              },
            }
          },
          emapthyMapping {
            description,
            users[] {
              image {
                asset->{
                  _id,
                  url
                }
              },
            }
          },
          painPoints[] {
            heading,
            description,
          },
          competitiveAnalysis {
            description,
            details[] {
              image {
                asset->{
                  _id,
                  url
                }
              },
            }
          },
          secondaryResearch {
            description,
            researchDetails[] {
              image {
                asset->{
                  _id,
                  url
                }
              },
            }
          },
        },


        challenge {
          overview,
          points[] {
            heading,
            description,
            image {
              asset-> {
                _id,
                url
              }
            },
          },
        }, 


        wireframe {
          description,
          paperwireframe[] {
            description,
            image {
              asset-> {
                _id,
                url
              }
            },
          },
          digitalwireframe[] {
            description,
            image {
              asset-> {
                _id,
                url
              }
            },
          },
          lofiwireframe[] {
            description,
            image {
              asset-> {
                _id,
                url
              }
            },
          },
        },


        usabilitystudies[] {
          heading,  
          description,
        },


        mockups {
          description,
          mockupdesign[] {
            heading,
            description,
            image {
              asset-> {
                _id,
                url
              }
            },
          },
        },   
        
        
        accessibility[] {
          heading,  
          description,
        },


        conclusion{
          outcome[]{
            heading,
            description
          },
          takeaways,
        },


        conclusion{
          outcome[]{
            heading,
            description
          },
          takeaways,
        },

        message,


       }`,
        { slug }
      )
      .then((data) => {
        console.log(data);
        setCasestudyDetails(data[0]);
      })
      .catch(console.error);
  }, [slug]);
  if (!casestudyDetails)
    return (
      <div>
        <CaseStudySkeleton />
      </div>
    );

  return (
    <PageView>
      {/* <ProgressBar triggerSelector="#mySection" /> */}

      <section className=" flex flex-col gap-[96px] mt-[80px]">
        {/* <HeadingImage imgurl={casestudyDetails.mainImage.asset.url} /> */}
        <AboutProject
          id="about"
          project={casestudyDetails?.project}
          projectintro={casestudyDetails?.projectintro}
          projectlink={casestudyDetails?.projectlink}
        />
        <Problem id="problem" problem={casestudyDetails?.problem} />
        <Goal id="goal" goal={casestudyDetails.goal} />
        <Solution id="solution" solution={casestudyDetails.solution} />
        <Research id="research" research={casestudyDetails?.research} />
        <Challenge id="challenge" challenge={casestudyDetails?.challenge} />
        <Wireframe id="wireframe" wireframe={casestudyDetails.wireframe} />
        <UsabilityStudy
          id="usability"
          usabilitystudies={casestudyDetails?.usabilitystudies}
        />
        <Mockups id="mockups" mockups={casestudyDetails?.mockups} />
        <Accessibility
          id="accessibility"
          accessibility={casestudyDetails?.accessibility}
        />
        <Conclusion id="conclusion" conclusion={casestudyDetails?.conclusion} />
        <Message message={casestudyDetails?.message} />
      </section>
    </PageView>
  );
};

export default CaseStudyDetails;
