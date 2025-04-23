// import { useState, useEffect } from "react";
// import ReviewCard from "../../../components/ui/card/ReviewCard";
// import SectionTitle from "../../../components/ui/SectionTitle";
// import client from "../../../client";

// const ReviewSection = () => {
//   const [allreview, setallreview] = useState([]);

//   useEffect(() => {
//     client
//       .fetch(
//         `*[_type == "review"]{
//           order,
//           image{
//             asset->{
//               _id,
//               url
//             },
//           },
//           username,
//           rolecompany,
//           releasedate,
//           message{
//             overview[]{
//               ...,
//               _type == "block" => {
//                 ...,
//               },
//               type == "image" => {
//                 ...,
//                 asset->
//               }
//             },
//           },
//         }`
//       )
//       .then((data) => {
//         data.sort((a, b) => parseInt(a.order) - parseInt(b.order));
//         setallreview(data);
//       })
//       .catch(console.error);
//   }, []);

//   return (
//     <section className=" flex flex-col py-40">
//       <SectionTitle title="Kind words from the people who hired me." />

//       <section className="grid grid-rows lg:grid-cols-2 md:grid-cols-2 gap-8">
//         {allreview &&
//           allreview.map((review, index) => (
//             <div key={review._id}>
//               <ReviewCard review={review} />
//             </div>
//           ))}
//       </section>
//     </section>
//   );
// };

// export default ReviewSection;

import { useState, useEffect, useRef } from "react";
import ReviewCard from "../../../components/ui/card/ReviewCard";
import SectionTitle from "../../../components/ui/SectionTitle";
import client from "../../../client";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";

const ReviewSection = () => {
  const [allreview, setallreview] = useState([]);
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    client
      .fetch(
        `*[_type == "review"]{
          _id,
          order,
          image{
            asset->{
              _id,
              url
            },
          },
          username,
          rolecompany,
          releasedate,
          message{
            overview[]{
              ...,
              _type == "block" => {
                ...,
              },
              _type == "image" => {
                ...,
                asset->
              }
            },
          },
        }`
      )
      .then((data) => {
        const sorted = data.sort(
          (a, b) => parseInt(a.order) - parseInt(b.order)
        );
        setallreview(sorted);
        setTimeout(updateScrollButtons, 300); // wait for DOM to update
      })
      .catch(console.error);
  }, []);

  const updateScrollButtons = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.offsetWidth < el.scrollWidth - 5);
  };

  const scrollBy = (offset) => {
    const el = scrollRef.current;
    if (el) {
      el.scrollBy({ left: offset, behavior: "smooth" });
      setTimeout(updateScrollButtons, 300); // delay update after scroll
    }
  };

  // Add window resize listener
  useEffect(() => {
    window.addEventListener("resize", updateScrollButtons);
    return () => {
      window.removeEventListener("resize", updateScrollButtons);
    };
  }, []);

  return (
    <section className="relative flex flex-col">
      <SectionTitle title="Kind words from the people who hired me." />

      <div className="w-full relative">
        {/* This wrapper div with overflow-hidden constrains the horizontal scrolling 
            but allows the page to continue scrolling vertically */}
        <div className="overflow-hidden">
          <div
            ref={scrollRef}
            className="flex overflow-x-auto scroll-smooth space-x-6 px-4 snap-x snap-mandatory hide-review-scrollbar"
            onScroll={updateScrollButtons}
          >
            {allreview.map((review) => (
              <div key={review._id} className=" space-x-4  snap-center my-4">
                <ReviewCard review={review} />
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4 justify-end mt-8 ">
          <button
            onClick={() => scrollBy(-380)}
            disabled={!canScrollLeft}
            className={` bg-white shadow-md p-2 rounded-full z-10 ${
              !canScrollLeft ? "opacity-30 cursor-not-allowed" : ""
            }`}
          >
            <ArrowLeft size={24} />
          </button>

          <button
            onClick={() => scrollBy(380)}
            disabled={!canScrollRight}
            className={`bg-white shadow-md p-2 rounded-full z-10 ${
              !canScrollRight ? "opacity-30 cursor-not-allowed" : ""
            }`}
          >
            <ArrowRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ReviewSection;
