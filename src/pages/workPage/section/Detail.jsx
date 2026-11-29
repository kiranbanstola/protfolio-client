import React from "react";
import CustomPortableText from "../../../components/CustomPortableText/CustomPortableText";

const Detail = ({ project, intro, detail }) => {
  const featuredUrl = project?.featuredImage?.asset?.url;

  if (!project?.title && !intro && !featuredUrl && !detail) return null;

  return (
    <section className="flex max-w-[1100px] flex-col gap-10 md:pt-28">
      {/* Grey lead line */}
      {project?.title && (
        <p className="body-one text-neutral-500">{project.title}</p>
      )}

      {/* Intro text */}
      {intro?.overview && <CustomPortableText value={intro.overview} />}

      {/* Featured image */}
      {featuredUrl && (
        <img
          src={featuredUrl}
          alt=""
          className="w-full rounded-3xl object-cover"
        />
      )}

      {/* Case study body */}
      {detail?.overview && <CustomPortableText value={detail.overview} />}
    </section>
  );
};

export default Detail;
