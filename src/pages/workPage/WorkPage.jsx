import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import client from "../../client.js";
import PageView from "../../components/pageView/PageView";
import SectionTitle from "../../components/ui/SectionTitle";
import CaseStudyCardSkeleton from "../../components/skeletonLoading/CaseStudyCardSkeleton.jsx";
import WorkCard from "../../components/ui/WorkCard.jsx";

const WorkPage = () => {
  const [allposts, setallposts] = useState([]);
  const [loading, setLoading] = useState(true); // Add loading state

  useEffect(() => {
    client
      .fetch(
        `*[_type == "post"]{
          id,
          slug,
          projectLink, 
          project{
            logoImage{
              asset->{
                _id,
                url
              }
            },
            title,
            role,
            duration,
            summary,
            mainImage{
              asset->{
                _id,
                url
              }
            },
          },
          buttonlabel,
        }`
      )
      .then((data) => {
        data.sort((a, b) => parseInt(b.id) - parseInt(a.id));

        // console.log(data);
        setallposts(data);
        setLoading(false); // Set loading to false when data is fetched
      })
      .catch(console.error);
  }, []);

  return (
    <PageView>
      <SectionTitle
        title="Project I have Done"
        description="During my work experience, I had the opportunity to work with small and large groups of people, where I learnt many things from the bottom up."
      />

      {loading ? ( // Display skeleton loading component while data is loading
        <div className="flex flex-col gap-[24px]">
          <CaseStudyCardSkeleton />
          <CaseStudyCardSkeleton />
          <CaseStudyCardSkeleton />
        </div>
      ) : (
        <div className="flex flex-col gap-[24px]">
          {allposts &&
            allposts.map((post) => (
              <div key={post.id}>
                {post.slug?.current ? (
                  <Link
                    to={
                      post.slug?.current ? `/works/${post.slug.current}` : "#"
                    }
                    key={`post_${post.id}`}
                  >
                    <WorkCard post={post} />
                  </Link>
                ) : (
                  <a href={post.projectLink} target="_blank" rel="noreferrer">
                    <WorkCard post={post} />
                  </a>
                )}
              </div>
            ))}
        </div>
      )}
    </PageView>
  );
};

export default WorkPage;
