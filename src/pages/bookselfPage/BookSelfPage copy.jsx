import PageView from "../../components/pageView/PageView";
// import BookSelfCard from "../../components/ui/BookSelfCard";
import SectionTitle from "../../components/ui/SectionTitle";
// import GalleryGroup from "../../components/ui/GalleryGroup";
import GalleryGroup from "../../components/ui/GalleryGroup copy";

import book1spine from "../../assets/image/bookself/spline TDOEDT.png";
import book1front from "../../assets/image/bookself/Front TDOEDT.png";
import book2spine from "../../assets/image/bookself/spline AH.png";
import book2front from "../../assets/image/bookself/Front AH.jpg";
import book3spine from "../../assets/image/bookself/spline TDOEDT.png";
import book3front from "../../assets/image/bookself/Front TDOEDT.png";
import book4spine from "../../assets/image/bookself/spline TDOEDT.png";
import book4front from "../../assets/image/bookself/Front TDOEDT.png";
import book5spine from "../../assets/image/bookself/spline TDOEDT.png";
import book5front from "../../assets/image/bookself/Front TDOEDT.png";

const BookSelfPage = () => {
  const bookData = [
    {
      spineImage: book1spine,
      coverImage: book1front,
    },
    {
      spineImage: book2spine,
      coverImage: book2front,
    },
    {
      spineImage: book3spine,
      coverImage: book3front,
    },
    {
      spineImage: book4spine,
      coverImage: book4front,
    },
    {
      spineImage: book5spine,
      coverImage: book5front,
    },
  ];

  return (
    <PageView>
      <SectionTitle
        title="My Bookself"
        description="Here are some of my favorite books I've read or have on my bookshelf and recommend reading"
      />
      <GalleryGroup bookData={bookData} />
    </PageView>
  );
};

export default BookSelfPage;
