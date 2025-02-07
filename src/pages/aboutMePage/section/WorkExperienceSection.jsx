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
    <section className="max-w-[620px] mx-auto flex flex-col gap-8 mt-20 text-center">
      <SectionTitle title="Professional Experience" />
      {loading ? (
        <section className="flex flex-col gap-14">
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
        <section className="flex flex-col gap-14">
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
