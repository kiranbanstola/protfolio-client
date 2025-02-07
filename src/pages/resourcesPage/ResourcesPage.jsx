import { useEffect, useState } from "react";
import PageView from "../../components/pageView/PageView";
// import Buymecoffee from "../../components/ui/Buymecoffee";
import ResourcesCard from "../../components/ui/card/ResourcesCard";

import SectionTitle from "../../components/ui/SectionTitle";
import SEOComponent from "../../components/seo/SEOComponent";
import seoData from "../../components/seo/seoData";

import client from "../../client.js";
import ResourcesCardSkeleton from "../../components/skeletonLoading/ResourcesCardSkeleton.jsx";

const ResourcesPage = () => {
  const [allresources, setallresources] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    client
      .fetch(
        `*[_type == "resources"]{
          name,
          link,
          downloads,
          buttonlabel,
            image{
              asset->{
                _id,
                url
              },
          },
        }`
      )
      .then((data) => {
        data.sort((a, b) => parseInt(b.downloads) - parseInt(a.downloads));

        // console.log(data);
        setallresources(data);
        setLoading(false);
      })
      .catch(console.error);
  }, []);
  return (
    <PageView>
      <SEOComponent page={seoData.resources} />

      {/* <SEOComponent
        title=" Resources - Kiran Banstola "
        description="Sharing the files that will be helpful for you."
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
            content: "https://www.kiranbanstola.com/resources",
          },
          {
            name: "twitter:url",
            content: "https://www.kiranbanstola.com/resources",
          },
          // Title
          {
            name: "og:title",
            content: "Resources - Kiran Banstola",
          },
          {
            name: "twitter:title",
            content: "Resources - Kiran Banstola",
          },
          // Description
          {
            name: "og:description",
            content: "Sharing the files that will be helpful for you.",
          },
          {
            name: "twitter:description",
            content: "Sharing the files that will be helpful for you.",
          },
        ]}
      /> */}

      <section>
        <SectionTitle
          title="Resources Helpful for you"
          description="Sharing the files that will be helpful for you."
        />
        {loading ? (
          <section className="grid grid-rows lg:grid-cols-3 md:grid-cols-2   gap-6">
            <ResourcesCardSkeleton />
            <ResourcesCardSkeleton />
            <ResourcesCardSkeleton />
          </section>
        ) : (
          <section className="grid grid-rows lg:grid-cols-3 md:grid-cols-2 place-content-stretch gap-6">
            {allresources &&
              allresources.map((resources) => (
                <a
                  key={resources.name}
                  href={resources.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  <ResourcesCard resources={resources} imgalt="your-alt-text" />
                </a>
              ))}
          </section>
        )}
      </section>

      {/* <div className="mt-8">
        <Buymecoffee label="Like the resources? You can support me." />
      </div> */}
    </PageView>
  );
};

export default ResourcesPage;
