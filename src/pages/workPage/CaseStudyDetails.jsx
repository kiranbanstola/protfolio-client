import PageView from "../../components/pageView/PageView";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import client from "../../client.js";
import CaseStudySkeleton from "../../components/skeletonLoading/CaseStudySkeleton";
import SEOComponent from "../../components/seo/SEOComponent";

import AboutProject from "./section/AboutProject";
import Detail from "./section/Detail.jsx";
import PasswordEntry from "../../components/ui/PasswordEntry.jsx";

const CaseStudyDetails = () => {
  const [casestudyDetails, setCasestudyDetails] = useState(null);
  const [isLocked, setIsLocked] = useState(true);
  const { slug } = useParams();

  useEffect(() => {
    client
      .fetch(
        `*[slug.current == $slug]{
        slug,
        isNDA,
        password,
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

        detail{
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
        { slug }
      )
      .then((data) => {
        // console.log(data);
        setCasestudyDetails(data[0]);
        setIsLocked(data[0]?.isNDA || true);
      })
      .catch(console.error);
  }, [slug]);

  const handleUnlock = () => {
    setIsLocked(false);
  };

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

      <section className="  mt-[80px]">
        <div className="flex flex-col gap-[48px] ">
          {casestudyDetails && (
            <AboutProject
              id="about"
              project={casestudyDetails.project}
              projectintro={casestudyDetails.projectintro}
              projectlink={casestudyDetails.projectlink}
            />
          )}

          {casestudyDetails.isNDA && isLocked ? (
            <PasswordEntry onUnlock={handleUnlock} />
          ) : (
            <Detail id="detail" detail={casestudyDetails.detail} />
          )}
        </div>
      </section>
    </PageView>
  );
};

export default CaseStudyDetails;
