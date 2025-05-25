import PageView from "../../components/pageView/PageView";
import SectionTitle from "../../components/ui/SectionTitle";
import SEOComponent from "../../components/seo/SEOComponent";
import { useEffect, useState } from "react";
import client from "../../client";
import BookTemplate from "../../components/ui/BookCard/Booktemplate";

const BookShelfPage = () => {
  const [allbook, setallbook] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    client
      .fetch(
        `*[_type == "bookshelf"]{
          name,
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
        setallbook(data);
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
          <div className="rounded-[40px] h-[300px] bg-neutral-200 animate-pulse" />
          <div className="rounded-[40px] h-[300px] bg-neutral-200 animate-pulse" />
          <div className="rounded-[40px] h-[300px] bg-neutral-200 animate-pulse" />
          <div className="rounded-[40px] h-[300px] bg-neutral-200 animate-pulse" />
        </section>
      ) : (
        <section
          className="grid grid-rows xl:grid-cols-6 lg:grid-cols-5
         md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-10"
        >
          {allbook &&
            allbook.map((bookshelf) => (
              <a
                key={bookshelf.name}
                href={bookshelf.link}
                target="_blank"
                rel="noreferrer"
              >
                <BookTemplate
                  coverimage={bookshelf.image.asset.url}
                ></BookTemplate>
              </a>
            ))}
        </section>
      )}
    </PageView>
  );
};

export default BookShelfPage;
