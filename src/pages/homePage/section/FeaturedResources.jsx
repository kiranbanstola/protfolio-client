import React, { useEffect, useState } from "react";
import client from "../../../client";
import ResourcesCardSkeleton from "../../../components/skeletonLoading/ResourcesCardSkeleton";
import ResourcesCard from "../../../components/ui/card/ResourcesCard";
import SectionTitle from "../../../components/ui/SectionTitle";
import MyButton from "../../../components/ui/MyButton";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "@phosphor-icons/react";

const FeaturedResources = () => {
  const [allresources, setallresources] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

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
    <section className="flex- flex-col h-screen items-center justify-center">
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
        <section className="w-full flex flex-col gap-12">
          <div className="grid grid-rows lg:grid-cols-3 md:grid-cols-2 gap-6">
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
          </div>
          <MyButton
            className="text-center flex w-fit items-center mx-auto gap-8"
            type="primarybutton"
            onClick={() => navigate("/resources")}
            icon={<ArrowRight />}
          >
            More resources
          </MyButton>
        </section>
      )}
    </section>
  );
};

export default FeaturedResources;
