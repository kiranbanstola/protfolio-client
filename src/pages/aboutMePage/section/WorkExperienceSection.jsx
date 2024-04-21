import { useState } from "react";
import SectionTitle from "../../../components/ui/SectionTitle";
import WorkExperience from "../../../components/ui/card/WorkExperience";
import client from "../../../client";
import { useEffect } from "react";
import WorkExperienceSkeleton from "../../../components/skeletonLoading/WorkExperienceSkeleton";

const WorkExpereinceSection = () => {
  const [allwork, setallwork] = useState();
  const [loading, setLoading] = useState(true);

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
  
        }`
      )
      .then((data) => {
        data.sort((a, b) => parseInt(b.order) - parseInt(a.order));

        // console.log(data);
        setallwork(data);
        setLoading(false);
      })
      .catch(console.error);
  }, []);
  return (
    <section>
      <SectionTitle
        title="Professional Experience"
        description="During my work experience, I had the opportunity to work with small
      and large groups of people, where I learnt many things from the bottom
      up."
      />
      {loading ? (
        <section className="flex flex-col gap-[56px]">
          <div className="opacity-90">
            <WorkExperienceSkeleton />
          </div>
          <div className="opacity-60">
            <WorkExperienceSkeleton />
          </div>
          <div className="opacity-30">
            <WorkExperienceSkeleton />
          </div>
        </section>
      ) : (
        <section className="flex flex-col gap-[56px]">
          {allwork &&
            allwork.map((work) => (
              <WorkExperience work={work} imgalt="your-alt-text" />
            ))}
        </section>
      )}
    </section>
  );
};

export default WorkExpereinceSection;
