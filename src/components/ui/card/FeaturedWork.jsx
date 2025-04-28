import {
  AppStoreLogo,
  ArrowUpRight,
  GooglePlayLogo,
} from "@phosphor-icons/react";
import React from "react";

const FeaturedWork = ({ post }) => {
  return (
    <section className="group flex flex-col justify-center items-center relative overflow-clip bg-neutral-50 rounded-3xl md:rounded-[48px] shadow-sm mt-8 transition-all duration-300">
      <div className="h-full w-full absolute bottom-0 mx-auto group-hover:imagehighlight z-0 "></div>
      <div className="w-full flex flex-col  items-start lg:flex-col gap-2 py-8 px-8 text-left z-40">
        <div className=" flex flex-row w-full">
          <span>
            {post.project.logoImage && (
              <img
                src={post.project.logoImage.asset.url}
                alt=""
                className="object-scale-down h-10 my-4 "
              />
            )}
          </span>

          <div className="flex flex-row w-full justify-end">
            {post.projectlink && (
              <div className="flex flex-col md:flex-row gap-2 ">
                {post.projectlink.wlink && (
                  <a
                    href={post.projectlink.wlink}
                    target="_blank"
                    rel="noreferrer"
                    className="p-6 bg-neutral-100 text-neutral-900 cursor-pointer rounded-full hoverstate"
                  >
                    <ArrowUpRight size={24} weight="bold" />
                  </a>
                )}
                {post.projectlink.alink && (
                  <a
                    href={post.projectlink.alink}
                    target="_blank"
                    rel="noreferrer"
                    className="p-6 bg-neutral-100 text-neutral-900 cursor-pointer rounded-full hoverstate"
                  >
                    <GooglePlayLogo size={24} weight="bold" />
                  </a>
                )}
                {post.projectlink.ilink && (
                  <a
                    href={post.projectlink.ilink}
                    target="_blank"
                    rel="noreferrer"
                    className="p-6 bg-neutral-100 text-neutral-900 cursor-pointer rounded-full hoverstate"
                  >
                    <AppStoreLogo size={24} weight="bold" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
        <p className="text-neutral-900 heading-one w-full">
          {post.project.title}
        </p>
        <p className="text-neutral-600 tagline w-full">
          {post.project.summary}
        </p>
      </div>
      {post.project.featuredImage && (
        <img
          src={post.project.featuredImage.asset.url}
          alt=""
          className="w-full aspect-[16/9] object-scale-down transition-transform duration-300 group-hover:scale-105 "
        />
      )}
    </section>
  );
};

export default FeaturedWork;
