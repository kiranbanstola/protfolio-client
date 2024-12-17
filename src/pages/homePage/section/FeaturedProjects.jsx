import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import client from "../../../client.js";
import FeaturedWork from "../../../components/ui/card/FeaturedWork.jsx";
import MyButton from "../../../components/ui/MyButton.jsx";
import { ArrowRight } from "@phosphor-icons/react";

const FeaturedProjectsSection = () => {
  const [featuredProjects, setFeaturedProjects] = useState([]);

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
    <section className=" flex flex-col my-60 gap-4 ">
      <p className="heading-four text-center uppercase tracking-[8px]">
        SELECTED PROJECTS
      </p>
      <hr />
      {featuredProjects.length > 0 && (
        <section className="flex flex-col gap-32 mt-12">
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
            className="text-center flex w-fit mx-auto items-center  gap-8"
            type="primarybutton"
            text="Explore All Work"
            link="/works"
            icon={<ArrowRight />}
          />
        </section>
      )}
    </section>
  );
};

export default FeaturedProjectsSection;
