import PageView from "../../components/pageView/PageView";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import client from "../../client.js";
import HeadingImage from "./section/HeadingImage";
import ProjectInformation from "./section/ProjectInformation";
import imageUrlBuilder from "@sanity/image-url";

const builder = imageUrlBuilder(client);
function urlFor(source) {
  return builder.image(source);
}

const PostDetails = () => {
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
          description,
          "roles": roles[]->title,
          "tools": tools[]->title,
          "responsibility": responsibility[]->title,
       }`,
        { slug }
      )
      .then((data) => {
        setCasestudyDetails(data[0]);
      })
      .catch(console.error);
  }, [slug]);
  if (!casestudyDetails) return <div>Loading...</div>;

  return (
    <PageView>
      <section className=" flex flex-col mt-[80px] gap-[48px]">
        <HeadingImage imgurl={casestudyDetails.mainImage.asset.url} />
        <ProjectInformation
          projectName={casestudyDetails.title}
          projectTime={casestudyDetails.duration}
          projectLink={casestudyDetails.link}
          projectDescription={casestudyDetails.description}
          roles={casestudyDetails.roles}
          toolsUsed={casestudyDetails.tools}
          responsibility={casestudyDetails.responsibility}
        />
      </section>
    </PageView>
  );
};

export default PostDetails;
