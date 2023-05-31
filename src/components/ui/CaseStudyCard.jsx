import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import client from "../../client.js";
import MyButton from "./MyButton";

const CaseStudyCard = () => {
  const [allposts, setallposts] = useState([]);

  useEffect(() => {
    client
      .fetch(
        `*[_type == "post"]{
        title,
        description,
        "roles": roles[]->title,
        slug,
        logoImage{
          asset->{
          _id,
          url
        }
      },
        mainImage{
          asset->{
          _id,
          url
        }
      },
    }`
      )
      .then((data) => {
        setallposts(data);
      })
      .catch(console.error);
  }, []);

  return (
    <span>
      {allposts &&
        allposts.map((post, index) => (
          <Link to={"/" + post.slug.current} key={post.slug.current}>
            <span key={index}>
              <div className="flex flex-col md:flex-row gap-[8px] card-24 hoverstate md:items-center ">
                <div className="flex flex-col p-[24px] gap-[24px]">
                  <img
                    src={post.logoImage.asset.url}
                    alt=""
                    className="max-h-[32px] object-contain object-left"
                  ></img>
                  <p className="text-neutral-800 heading-two">{post.title}</p>
                  <p className="text-neutral-600 body-three">{post.roles}</p>
                  <p className="text-neutral-600 body-two">
                    {post.description}
                  </p>
                  <span>
                    <MyButton type="secondarybutton">View Case Study</MyButton>
                  </span>
                </div>
                <img
                  src={post.mainImage.asset.url}
                  alt=""
                  className=" max-w-[768px] md:max-w-[480px]  aspect-[32/25] "
                />
              </div>
            </span>
          </Link>
        ))}
    </span>
  );
};

export default CaseStudyCard;
