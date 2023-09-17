import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import client from "../../client.js";
import MyButton from "./MyButton";
import CaseStudyCardSkeleton from "../skeletonLoading/CaseStudyCardSkeleton.jsx";

const CaseStudyCard = () => {
  const [allposts, setallposts] = useState([]);

  useEffect(() => {
    client
      .fetch(
        `*[_type == "post"]{
          slug,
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
        
    }`
      )
      .then((data) => {
        // console.log(data);

        setallposts(data);
      })
      .catch(console.error);
  }, []);
  if (!allposts)
    return (
      <div className="flex flex-col gap-[24px]">
        <CaseStudyCardSkeleton />
      </div>
    );

  return (
    <section className="flex flex-col gap-[24px]">
      {allposts &&
        allposts.map((post, index) => (
          <Link
            to={post.slug?.current ? `/works/${post.slug.current}` : "#"}
            key={post.slug?.current || index}
          >
            <span key={index}>
              <div className="flex flex-col md:flex-row card-24 hoverstate md:items-center ">
                <div className="flex flex-col p-[24px] gap-[24px]">
                  <img
                    src={post.project.logoImage.asset.url}
                    alt=""
                    className="max-h-[40px] object-contain object-left"
                  ></img>

                  <div className="flex flex-col gap-[4px]">
                    <p className="text-content-primary heading-two">
                      {post.project.title}
                    </p>
                    <span>
                      <span className="text-content-tertiary body-one">
                        {post.project.role}
                      </span>{" "}
                      ·{" "}
                      <span className="text-content-tertiary body-one">
                        {post.project.duration}
                      </span>
                    </span>
                  </div>

                  <p className="text-content-tertiary body-one">
                    {post.project.summary}
                  </p>
                  <span>
                    <MyButton type="secondarybutton">View Case Study</MyButton>
                  </span>
                </div>
                <img
                  src={post.project.mainImage.asset.url}
                  alt=""
                  className=" max-w-[768px] md:max-w-[480px]  aspect-[32/25] "
                />
              </div>
            </span>
          </Link>
        ))}
    </section>
  );
};

export default CaseStudyCard;
