import PageView from "../../components/pageView/PageView";
import BookSelfCard from "../../components/ui/BookSelfCard";
import SectionTitle from "../../components/ui/SectionTitle";

import thecreativitychallenge from "../../assets/image/bookself/thecreativitychallenge.jpg";
import steallikeanartist from "../../assets/image/bookself/steallikeanartist.jpg";
import thedesignofeverydaythings from "../../assets/image/bookself/thedesignofeverydaythings.jpg";
import hooked from "../../assets/image/bookself/Front Hooked.png";
import atomichabits from "../../assets/image/bookself/Front AH.jpg";
import compoundeffect from "../../assets/image/bookself/compoundeffect.png";
import SEOComponent from "../../components/seo/SEOComponent";

const BookSelfPage = () => {
  return (
    <PageView>
      <SEOComponent
        title="BookSelf - Kiran Banstola"
        description="Here are some of my favorite books I've read or have on my bookshelf and recommend reading."
        meta={[
          {
            name: "og:title",
            content: "BookSelf - Kiran Banstola ",
          },
          {
            name: "og:description",
            content:
              "Here are some of my favorite books I've read or have on my bookshelf and recommend reading.",
          },
          {
            name: "twitter:card",
            content: "summary",
          },
          {
            name: "twitter:title",
            content: "BookSelf - Kiran Banstola ",
          },
          {
            name: "twitter:description",
            content:
              "Here are some of my favorite books I've read or have on my bookshelf and recommend reading.",
          },
          {
            name: "twitter:site",
            content: "@kiranbanstola",
          },
          {
            name: "og:title",
            content: "BookSelf - Kiran Banstola ",
          },
          {
            name: "og:description",
            content:
              "Here are some of my favorite books I've read or have on my bookshelf and recommend reading.",
          },
          {
            name: "og:image",
            content:
              "https://www.kiranbanstola.com/static/media/profile.273947ac1938509ae028.webp",
          },
          {
            name: "og:url",
            content: "https://www.kiranbanstola.com/bookshelf",
          },
          {
            name: "og:site_name",
            content: "BookSelf - Kiran Banstola ",
          },
          {
            name: "og:type",
            content: "website",
          },
        ]}
        key="creativity, creative thinking, creative challenge, ideation, innovation, problem solving, design, user experience, human-centered design, intuitive design, simplicity, visual design, stealing ideas, remixing, creative work, habits, atomic habits, compound effect, small habits, incremental progress,progress, improvement, reading list, book recommendations, must read books, design books, creativity books, self-help books, personal growth, life-changing books, goodreads, book summaries, book reviews, bookself, online bookself, virtual library, virtual bookshelf"
      />
      <SectionTitle
        title="My Bookself"
        description="Here are some of my favorite books I've read or have on my bookshelf and recommend reading"
      />
      <section className="mt-[16px] masonry-1-col sm:masonry-2-col md:masonry-3-col ">
        <BookSelfCard
          booklink="https://www.goodreads.com/book/show/24870828-the-creativity-challenge"
          bookimage={thecreativitychallenge}
          showPill={true}
          text="Currently Reading"
          color="neutral"
        />
        <BookSelfCard
          booklink="https://www.goodreads.com/book/show/17290807-the-design-of-everyday-things"
          bookimage={thedesignofeverydaythings}
        />
        <BookSelfCard
          booklink="https://www.goodreads.com/book/show/13099738-steal-like-an-artist"
          bookimage={steallikeanartist}
        />

        <BookSelfCard
          booklink="https://www.goodreads.com/book/show/22668729-hooked"
          bookimage={hooked}
        />

        <BookSelfCard
          booklink="https://www.goodreads.com/book/show/40121378-atomic-habits"
          bookimage={atomichabits}
        />
        <BookSelfCard
          booklink="https://www.goodreads.com/book/show/9420697-the-compound-effect"
          bookimage={compoundeffect}
        />
      </section>
    </PageView>
  );
};

export default BookSelfPage;
