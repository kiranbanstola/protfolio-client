import PageView from "../../components/pageView/PageView";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import client from "../../client.js";

// import HeadingImage from "./section/HeadingImage";
// import ResearchSummary from "./section/ResearchSummary";
import AboutProject from "./section/AboutProject";
import GoalProblem from "./section/GoalProblem";
import Persona from "./section/Persona";
import PainPoints from "./section/PainPoints";
import Wireframe from "./section/Wireframe";
import RefineDesign from "./section/RefineDesign";
import Conclusion from "./section/Conclusion";
import ProgressBar from "../../components/ui/ProgressBar";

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
        title,
        slug,
        mainImage{
           asset->{
           _id,
           url
            }
          },
          duration,
          link,
          overview,
          "role": role[]->title,
          "tool": tool[]->title,
          "responsibility": responsibility[]->title,
          introImage{
            asset->{
            _id,
            url
             }
           },
           goal[] {
            finding
           },
           problem[] {
            finding
           },
           persona,
           personas[]{
            image{
              asset->{
                _id,
                url
              }
            },
            imgcaption
          },
           
            painpoint,
            painpoints[]{
              image{
                asset->{
                  _id,
                  url
                }
              },
              imgcaption
            },
            wireframe{
              heading,
              description
            },     
              paperwireframe[]{
                image{
                  asset->{
                    _id,
                    url
                  }
                },
                imgcaption
              }, 
              digitalwireframe[]{
                image{
                  asset->{
                    _id,
                    url
                  }
                },
                imgcaption
              }, 
              lofiwireframe[]{
                image{
                  asset->{
                    _id,
                    url
                  }
                },
                imgcaption
              }, 
             usabilitystudies[] {
              finding
            },
            refinedesign{
              heading,
              description
            },
            mockups[]{
              image{
                asset->{
                  _id,
                  url
                }
              },
              imgcaption
            },  
            accessibility[] {
              consideration
            },
            takeaways[]{
              subheading,
              description,
              quote,
            },
            
       }`,
        { slug }
      )
      .then((data) => {
        setCasestudyDetails(data[0]);
      })
      .catch(console.error);
  }, [slug]);
  if (!casestudyDetails)
    return (
      <div className=" flex mt-[240px] justify-center">Loading data...</div>
    );

  return (
    <PageView>
      <ProgressBar triggerSelector="#mySection" />

      <section className=" flex flex-col mt-[80px] gap-[48px]">
        {/* <HeadingImage imgurl={casestudyDetails.mainImage.asset.url} /> */}
        <AboutProject
          id="about-project"
          projectName={casestudyDetails.title}
          projectTime={casestudyDetails.duration}
          projectLink={casestudyDetails.link}
          projectDescription={casestudyDetails.overview}
          role={casestudyDetails.role}
          tool={casestudyDetails.tool}
          responsibility={casestudyDetails.responsibility}
          src={casestudyDetails.introImage.asset.url}
        />
        <hr />
        <GoalProblem
          id="goal-problem"
          goal={casestudyDetails.goal}
          problem={casestudyDetails.problem}
        />
        <hr />
        {/* <ResearchSummary /> */}
        <Persona
          id="persona"
          persona={casestudyDetails.persona}
          personas={casestudyDetails.personas}
        />

        <PainPoints
          id="pain-points"
          painpoint={casestudyDetails.painpoint}
          painpoints={casestudyDetails.painpoints}
        />

        <Wireframe
          id="wireframe"
          wireframe={casestudyDetails.wireframe}
          paperwireframe={casestudyDetails.paperwireframe}
          digitalwireframe={casestudyDetails.digitalwireframe}
          lowfiwireframe={casestudyDetails.lofiwireframe}
          usabilitystudies={casestudyDetails.usabilitystudies}
        />
        <RefineDesign
          id="refine-design"
          refinedesign={casestudyDetails.refinedesign}
          mockups={casestudyDetails.mockups}
          accessibility={casestudyDetails.accessibility}
        />
        <Conclusion id="conclusion" takeaways={casestudyDetails.takeaways} />
      </section>
    </PageView>
  );
};

export default CaseStudyDetails;
