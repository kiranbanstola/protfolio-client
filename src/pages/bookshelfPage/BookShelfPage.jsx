import PageView from "../../components/pageView/PageView";
import BookShelfCard from "../../components/ui/card/BookShelfCard";
import SectionTitle from "../../components/ui/SectionTitle";
import SEOComponent from "../../components/seo/SEOComponent";

import { useEffect, useState } from "react";
import FigmaKitSkeleton from "../../components/skeletonLoading/FigmaKitSkeleton";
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
        title="My Bookself"
        description="Here are some of my favorite books I've read or have on my bookshelf and recommend reading."
      />

      {/* <SEOComponent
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
        ]}
      /> */}
      <SectionTitle
        title="My Bookshelf"
        description="Here are some of my favorite books I've read or have on my bookshelf and recommend reading"
      />
      {loading ? (
        <section className="grid grid-rows lg:grid-cols-3 md:grid-cols-2   gap-6">
          <FigmaKitSkeleton />
          <FigmaKitSkeleton />
          <FigmaKitSkeleton />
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
