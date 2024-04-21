import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import client from "../../client.js";
import PageView from "../../components/pageView/PageView";
import SectionTitle from "../../components/ui/SectionTitle";
import CaseStudyCardSkeleton from "../../components/skeletonLoading/CaseStudyCardSkeleton.jsx";
import WorkCard from "../../components/ui/card/WorkCard.jsx";
import SEOComponent from "../../components/seo/SEOComponent.jsx";

const WorkPage = () => {
  const [allposts, setallposts] = useState([]);
  const [loading, setLoading] = useState(true);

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
        setLoading(false);
      })
      .catch(console.error);
  }, []);

  return (
    <PageView>
      <SEOComponent
        title=" Works - Kiran Banstola "
        description="During my work experience, I had the opportunity to work with small and large groups of people, where I learnt many things from the bottom up."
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
            content: "https://www.kiranbanstola.com/works",
          },
          {
            name: "twitter:url",
            content: "https://www.kiranbanstola.com/works",
          },
          // Title
          {
            name: "og:title",
            content: "Works - Kiran Banstola",
          },
          {
            name: "twitter:title",
            content: "Works - Kiran Banstola",
          },
          // Description
          {
            name: "og:description",
            content:
              "During my work experience, I had the opportunity to work with small and large groups of people, where I learnt many things from the bottom up.",
          },
          {
            name: "twitter:description",
            content:
              "During my work experience, I had the opportunity to work with small and large groups of people, where I learnt many things from the bottom up.",
          },

          // Image
          {
            name: "og:image",
            content:
              "https://www.kiranbanstola.com/static/media/ogimage.2be8aba10864bee4f744.png",
          },
          {
            name: "twitter:image",
            content:
              "https://www.kiranbanstola.com/static/media/ogimage.2be8aba10864bee4f744.png",
          },
        ]}
        key="1sys, laundry, laundry app, laundry service, driver, business, manage, chain, edgetracker, trading, trades, track trades, trading platform, trading app, trader tools, data-driven decisions, leafylife, healthy plants, plant care, diagnostics, reminders, community, connect users, petpal, pet adoption, pet search, visit pets, online pet profiles, meropadhai, education marketplace, online learning, marketplace, training courses, everestbuzz, travel, trekking, tourism, nepal travel, merohomestay, homestays, homestay booking, homestay marketplace, trippybug, trip planning, travel platform, booklifter, global library, book sharing, restrox, restaurant management, restaurant operations, restaurant app, restaurant pos, lead ux designer, lead ui designer, ui designer, ux designer, manage projects, visual identity, style guides, design systems, information architecture, user flows, wireframes, prototypes, iteration, collaboration, logo design, icon design, illustration, front-end development, back-end development, full stack development, coding, programming, developers, development team, cross-functional teams, stakeholders, clients, project management, agile methodology, scrum, kanban, lean ux, design sprints, innovation, creativity, analytics, seo, marketing, social media, advertising, digital marketing, landing pages, conversion"
      />
      <SectionTitle
        title="Project I have Done"
        description="During my work experience, I had the opportunity to work with small and large groups of people, where I learnt many things from the bottom up."
      />

      {loading ? (
        <section className="flex flex-col gap-[24px]">
          <CaseStudyCardSkeleton />
          <span className="opacity-70">
            <CaseStudyCardSkeleton />
          </span>
          <span className="opacity-50">
            <CaseStudyCardSkeleton />
          </span>
        </section>
      ) : (
        <section className="flex flex-col gap-[48px]">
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
        </section>
      )}
    </PageView>
  );
};

export default WorkPage;
