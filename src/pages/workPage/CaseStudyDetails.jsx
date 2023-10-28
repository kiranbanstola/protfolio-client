import PageView from "../../components/pageView/PageView";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import client from "../../client.js";

import AboutProject from "./section/AboutProject";
import Problem from "./section/Problem";
import Goal from "./section/Goal";
import Background from "./section/Background";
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
import SEOComponent from "../../components/seo/SEOComponent";

const CaseStudyDetails = () => {
  const [casestudyDetails, setCasestudyDetails] = useState(null);
  const { slug } = useParams();

  useEffect(() => {
    client
      .fetch(
        `*[slug.current == $slug]{
        slug,
        keywords,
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


        projectlink{
          wlink,
          alink,
          ilink,
        },


        background{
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


        goal{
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
          successmetrics[] {
            heading,  
            description,
          },
        },
          
        
        solution{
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

        
        research{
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
          successmetrics[] {
            heading,  
            description,
          },

          
          painPoints[]{
            heading,
            description,
          },
        },


        challenge{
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
          successmetrics[] {
            heading,  
            description,
          },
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


        wireframe{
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


        usabilitystudies[]{
          heading,  
          description,
        },


        mockups{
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
        
        
        accessibility[]{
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
        // console.log(data);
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
      <SEOComponent
        title={casestudyDetails.project.title}
        description={casestudyDetails.projectintro.overview}
        meta={[
          // Extra
          {
            name: "twitter:domain",
            content: "kiranbanstola.com",
          },
          {
            name: "og:type",
            content: "website",
          },
          {
            name: "twitter:card",
            content: "summary_large_image",
          },
          {
            name: "twitter:site",
            content: "@kiranbanstola",
          },

          // URL
          {
            name: "og:url",
            content: "https://www.kiranbanstola.com/works" + slug,
          },
          {
            name: "twitter:url",
            content: "https://www.kiranbanstola.com/works" + slug,
          },
          // Title
          {
            name: "og:title",
            content: casestudyDetails.project.title,
          },
          {
            name: "twitter:title",
            content: casestudyDetails.project.title,
          },
          // Description
          {
            name: "og:description",
            content: casestudyDetails.projectintro.overview,
          },
          {
            name: "twitter:description",
            content: casestudyDetails.projectintro.overview,
          },

          // Image
          {
            name: "og:image",
            content: casestudyDetails.project.mainImage.asset.url,
          },
          {
            name: "twitter:image",
            content: casestudyDetails.project.mainImage.asset.url,
          },
        ]}
        key={casestudyDetails.keywords}
      />
      <section className=" flex flex-col gap-[48px] mt-[80px]">
        <AboutProject
          id="about"
          project={casestudyDetails?.project}
          projectintro={casestudyDetails?.projectintro}
          projectlink={casestudyDetails?.projectlink}
        />
        <Background id="background" background={casestudyDetails?.background} />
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
