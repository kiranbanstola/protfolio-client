import PageView from "../../components/pageView/PageView";
import BookShelfCard from "../../components/ui/card/BookShelfCard";
import SectionTitle from "../../components/ui/SectionTitle";
import SEOComponent from "../../components/seo/SEOComponent";
import { useEffect, useState } from "react";
import ResourcesCardSkeleton from "../../components/skeletonLoading/ResourcesCardSkeleton";
import client from "../../client";

const BookShelfPage = () => {
  const [allbookshelf, setallbookshelf] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    client
      .fetch(
        `*[_type == "bookshelf"]{
          name,
          writer,
          link,
          status,
            image{
              asset->{
                _id,
                url
              },
          },
        }`
      )
      .then((data) => {
        // console.log(data);
        setallbookshelf(data);
        setLoading(false);
      })
      .catch(console.error);
  }, []);

  return (
    <PageView>
      <SEOComponent
        title="My BookSelf - Kiran Banstola"
        description="Here are some of my favorite books I've read or have on my bookshelf and recommend reading."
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
            content: "https://www.kiranbanstola.com/bookself",
          },
          {
            name: "twitter:url",
            content: "https://www.kiranbanstola.com/bookself",
          },
          // Title
          {
            name: "og:title",
            content: "My BookSelf - Kiran Banstola",
          },
          {
            name: "twitter:title",
            content: "My BookSelf - Kiran Banstola",
          },
          // Description
          {
            name: "og:description",
            content:
              "Here are some of my favorite books I've read or have on my bookshelf and recommend reading.",
          },
          {
            name: "twitter:description",
            content:
              "Here are some of my favorite books I've read or have on my bookshelf and recommend reading.",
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
        key="creativity, creative thinking, creative challenge, ideation, innovation, problem solving, design, user experience, human-centered design, intuitive design, simplicity, visual design, stealing ideas, remixing, creative work, habits, atomic habits, compound effect, small habits, incremental progress,progress, improvement, reading list, book recommendations, must read books, design books, creativity books, self-help books, personal growth, life-changing books, goodreads, book summaries, book reviews, bookself, online bookself, virtual library, virtual bookshelf"
      />
      <SectionTitle
        title="My Bookshelf"
        description="Here are some of my favorite books I've read or have on my bookshelf and recommend reading"
      />
      {loading ? (
        <section className="grid grid-rows lg:grid-cols-3 md:grid-cols-2   gap-6">
          <ResourcesCardSkeleton />
          <ResourcesCardSkeleton />
          <ResourcesCardSkeleton />
        </section>
      ) : (
        <section className="grid grid-rows lg:grid-cols-3 md:grid-cols-2 gap-6">
          {allbookshelf &&
            allbookshelf.map((bookshelf) => (
              <a
                key={bookshelf.name}
                href={bookshelf.link}
                target="_blank"
                rel="noreferrer"
              >
                <BookShelfCard bookshelf={bookshelf} imgalt="your-alt-text" />
              </a>
            ))}
        </section>
      )}
    </PageView>
  );
};

export default BookShelfPage;
