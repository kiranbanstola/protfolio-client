import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import client from "../../../client.js";
import FeaturedWork from "../../../components/ui/card/FeaturedWork.jsx";
import MyButton from "../../../components/ui/MyButton.jsx";
import { ArrowRight } from "@phosphor-icons/react";

const FeaturedProjectsSection = () => {
  const [featuredProjects, setFeaturedProjects] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    client
      .fetch(
        `*[_type == "post" && isfeatured == true] | order(featuredorder asc){
          id,
          slug,
          isfeatured,
          featuredorder,
          projectLink, 
          project{
            logoImage{
              asset->{
                _id,
                url
              }
            },
            featuredImage {
                asset-> {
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
        setFeaturedProjects(data);
        // console.log(data);
      })
      .catch(console.error);
  }, []);

  return (
    <section className=" flex flex-col my-[240px] gap-[16px]">
      <p className="body-two uppercase tracking-widest">SELECTED PROJECTS</p>
      <hr />
      {featuredProjects.length > 0 && (
        <section className="flex flex-col gap-[32px] mt-[32px]">
          {featuredProjects.map((post) => (
            <div key={post.id}>
              {post.slug?.current ? (
                <Link
                  to={`/works/${post.slug.current}`}
                  key={`post_${post.id}`}
                >
                  <FeaturedWork post={post} />
                </Link>
              ) : (
                <a href={post.projectLink} target="_blank" rel="noreferrer">
                  <FeaturedWork post={post} />
                </a>
              )}
            </div>
          ))}

          <MyButton
            className="text-center flex w-fit items-center gap-[8px]"
            type="primarybutton"
            onClick={() => navigate("/works")}
            icon={<ArrowRight />}
          >
            Explore All Work
          </MyButton>
        </section>
      )}
    </section>
  );
};

export default FeaturedProjectsSection;
