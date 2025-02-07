import { useState } from "react";
import PageView from "../../components/pageView/PageView";
import SEOComponent from "../../components/seo/SEOComponent";
import BlogCard from "../../components/ui/card/BlogCard";
import SectionTitle from "../../components/ui/SectionTitle";
import client from "../../client";
import { useEffect } from "react";
import CaseStudyCardSkeleton from "../../components/skeletonLoading/CaseStudyCardSkeleton";

const BlogPage = () => {
  const [allblog, setallblog] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    client
      .fetch(
        `*[_type == "blog"]{
          name,
          intro,
          link,
          readTime,
          publishedDate,
          tag,
            image{
              asset->{
                _id,
                url
              },
          },
        }`
      )
      .then((data) => {
        data.sort(
          (a, b) => parseInt(b.publishedDate) - parseInt(a.publishedDate)
        );

        // console.log(data);
        setallblog(data);
        setLoading(false);
      })
      .catch(console.error);
  }, []);

  return (
    <PageView>
      <SEOComponent
        title="Blogs - Kiran Banstola"
        description="Exploring and sharing my thoughts, insights, and tutorials on design, development, case studies, and personal experiences through writing."
        meta={[
          // Extra
          {
            name: "twitter:domain",
            content: "kiranbanstola.com",
          },
          {
            name: "og:type",
            content: "website",
          },
          {
            name: "twitter:card",
            content: "summary_large_image",
          },
          {
            name: "twitter:site",
            content: "@kiranbanstola",
          },

          // URL
          {
            name: "og:url",
            content: "https://www.kiranbanstola.com/blogs",
          },
          {
            name: "twitter:url",
            content: "https://www.kiranbanstola.com/blogs",
          },
          // Title
          {
            name: "og:title",
            content: "Blogs - Kiran Banstola",
          },
          {
            name: "twitter:title",
            content: "Blogs - Kiran Banstola",
          },
          // Description
          {
            name: "og:description",
            content:
              "Exploring and sharing my thoughts, insights, and tutorials on design, development, case studies, and personal experiences through writing.",
          },
          {
            name: "twitter:description",
            content:
              "Exploring and sharing my thoughts, insights, and tutorials on design, development, case studies, and personal experiences through writing.",
          },

          // Image
        ]}
      />
      <SectionTitle
        title="Read My Blogs"
        description="Exploring and sharing my thoughts, insights, and tutorials on design,
      development, case studies, and personal experiences through writing."
      />

      {loading ? (
        <section className="flex flex-col   gap-6">
          <CaseStudyCardSkeleton />
          <CaseStudyCardSkeleton />
          <CaseStudyCardSkeleton />
        </section>
      ) : (
        <section className="flex flex-col gap-6  ">
          {allblog &&
            allblog.map((blog) => (
              <a
                key={blog.name}
                href={blog.link}
                target="_blank"
                rel="noreferrer"
              >
                <BlogCard blog={blog} imgalt="your-alt-text" />
              </a>
            ))}
        </section>
      )}
    </PageView>
  );
};

export default BlogPage;
