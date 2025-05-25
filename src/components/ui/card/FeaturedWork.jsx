import {
  AppStoreLogo,
  ArrowUpRight,
  GooglePlayLogo,
} from "@phosphor-icons/react";
import BlurredCanvasBackground from "../../BlurredCanvasBackground";

const FeaturedWork = ({ post }) => {
  return (
    <section className="group flex flex-col justify-center items-center relative overflow-clip bg-white rounded-3xl md:rounded-[48px] shadow-md transition-all duration-300">
      {/* <div className="h-full w-full absolute bottom-0 mx-auto group-hover:imagehighlight z-0  transition-all duration-300"> */}
      <div className="h-full w-full absolute bottom-0 mx-auto group-hover:imagehighlight z-0  opacity-0 group-hover:opacity-80  transition-all duration-300">
        <BlurredCanvasBackground />
      </div>
      <div className="w-full flex flex-col  items-start lg:flex-col gap-2 py-8 px-8 text-left z-40">
        <div className=" flex flex-row w-full items-center">
          <span>
            {post.project.logoImage && (
              <img
                src={post.project.logoImage.asset.url}
                alt=""
                className="object-scale-down h-10 my-4 "
              />
            )}
          </span>

          <div className="flex flex-row  w-full justify-end">
            {post.projectlink && (
              <div className="flex flex-row gap-4 ">
                {post.projectlink.wlink && (
                  <a
                    href={post.projectlink.wlink}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ArrowUpRight size={32} weight="bold" />
                  </a>
                )}
                {post.projectlink.alink && (
                  <a
                    href={post.projectlink.alink}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <GooglePlayLogo size={32} weight="bold" />
                  </a>
                )}
                {post.projectlink.ilink && (
                  <a
                    href={post.projectlink.ilink}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <AppStoreLogo size={32} weight="bold" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
        {/* Title */}
        <p className="text-neutral-900 heading-one w-full">
          {post.project.title}
        </p>
        {/* Subtitle  */}
        <p className="text-neutral-500 tagline w-full">
          {post.project.summary}
        </p>
        {/* Team */}
        {/* <div className="flex w-full text-neutral-900 gap-4">
          <span className="flex flex-col w-full">
            <div className="heading-three">Role</div>
            <div className="tagline text-neutral-500">{post.project.role}</div>
          </span>
          <span className="flex flex-col w-full">
            <div className="heading-three">Duration</div>
            <div className="tagline text-neutral-500">
              {post.project.duration}
            </div>
          </span>
          <span className="flex flex-col w-full">
            <div className="heading-three">Team</div>
            <div className="tagline text-neutral-500">
              {post.project.teamdescription}
            </div>
          </span>
        </div> */}
      </div>

      {/* Image */}
      {post.project.featuredImage && (
        <img
          src={post.project.featuredImage.asset.url}
          alt=""
          className="w-full aspect-[21/9] object-scale-down transition-transform duration-300 group-hover:scale-105 "
        />
      )}
    </section>
  );
};

export default FeaturedWork;
