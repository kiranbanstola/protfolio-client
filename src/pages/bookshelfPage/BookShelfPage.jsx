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

      <SectionTitle
        title="My Bookshelf"
        description="Here are some of my favorite books I've read or have on my bookshelf and recommend reading"
      />
      {loading ? (
        <section className="grid grid-rows lg:grid-cols-4 md:grid-cols-3   gap-6">
          <FigmaKitSkeleton />
          <FigmaKitSkeleton />
          <FigmaKitSkeleton />
          <FigmaKitSkeleton />
        </section>
      ) : (
        <section
          className="grid grid-rows xl:grid-cols-6 lg:grid-cols-5
         md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-10"
        >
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
