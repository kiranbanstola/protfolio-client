import PageView from "../../components/pageView/PageView";
import BookSelfCard from "../../components/ui/BookSelfCard";
import SectionTitle from "../../components/ui/SectionTitle";

import thecreativitychallenge from "../../assets/image/bookself/thecreativitychallenge.jpg";
import steallikeanartist from "../../assets/image/bookself/steallikeanartist.jpg";
import thedesignofeverydaythings from "../../assets/image/bookself/thedesignofeverydaythings.jpg";
import hooked from "../../assets/image/bookself/Front Hooked.png";
import atomichabits from "../../assets/image/bookself/Front AH.jpg";
import compoundeffect from "../../assets/image/bookself/compoundeffect.png";

const BookSelfPage = () => {
  return (
    <PageView>
      <SectionTitle
        title="My Bookself"
        description="Here are some of my favorite books I've read or have on my bookshelf and recommend reading"
      />
      <div className="mt-[16px] masonry-1-col sm:masonry-2-col md:masonry-3-col ">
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
      </div>
    </PageView>
  );
};

export default BookSelfPage;
