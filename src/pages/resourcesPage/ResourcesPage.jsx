import { useEffect, useState } from "react";
import PageView from "../../components/pageView/PageView";
import FigmaKit from "../../components/ui/card/FigmaKit";

import SectionTitle from "../../components/ui/SectionTitle";
import SEOComponent from "../../components/seo/SEOComponent";

import client from "../../client.js";
import FigmaKitSkeleton from "../../components/skeletonLoading/FigmaKitSkeleton.jsx";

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
      <SEOComponent
        title="Resources - Kiran Banstola"
        description="I made some useful UI Kits for designers of all levels that helps you speed up and spice up your designs."
      />

      <SectionTitle
        title="Resources Helpful for you"
        description="Some useful UI Kits for designers of all levels that helps you speed up and spice up your designs."
      />
      {loading ? (
        <section className="grid grid-rows lg:grid-cols-3 md:grid-cols-2   gap-6">
          <FigmaKitSkeleton />
          <FigmaKitSkeleton />
          <FigmaKitSkeleton />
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
                <FigmaKit resources={resources} imgalt="your-alt-text" />
              </a>
            ))}
        </section>
      )}
    </PageView>
  );
};

export default ResourcesPage;
