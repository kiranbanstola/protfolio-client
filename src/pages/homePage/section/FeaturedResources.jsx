import React, { useEffect, useState } from "react";
import client from "../../../client";
import ResourcesCardSkeleton from "../../../components/skeletonLoading/ResourcesCardSkeleton";
import ResourcesCard from "../../../components/ui/card/ResourcesCard";
import SectionTitle from "../../../components/ui/SectionTitle";

const FeaturedResources = () => {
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
        setallresources(data.slice(0, 3)); // Slice the array to show only top 3 resources

        // console.log(data);
        setLoading(false);
      })
      .catch(console.error);
  }, []);

  return (
    <section>
      <SectionTitle
        title="Resources Helpful for you"
        description="Sharing the files that will be helpful for you."
      />
      {loading ? (
        <section className="grid grid-rows lg:grid-cols-3 md:grid-cols-2   gap-[24px]">
          <ResourcesCardSkeleton />
          <ResourcesCardSkeleton />
          <ResourcesCardSkeleton />
        </section>
      ) : (
        <section className="grid grid-rows lg:grid-cols-3 md:grid-cols-2 gap-[24px]">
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
  );
};

export default FeaturedResources;
