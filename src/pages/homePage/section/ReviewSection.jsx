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
        // Use a longer timeout to ensure DOM is fully rendered
        setTimeout(updateScrollButtons, 500);
      })
      .catch(console.error);
  }, []);

  const updateScrollButtons = () => {
    const el = scrollRef.current;
    if (!el) return;

    // More precise scroll detection
    const scrollLeft = el.scrollLeft;
    const maxScrollLeft = el.scrollWidth - el.clientWidth;

    setCanScrollLeft(scrollLeft > 1); // Small threshold to account for floating point precision
    setCanScrollRight(scrollLeft < maxScrollLeft - 1);
  };

  const scrollBy = (offset) => {
    const el = scrollRef.current;
    if (!el) return;

    el.scrollBy({ left: offset, behavior: "smooth" });

    // Update buttons immediately and after scroll animation
    setTimeout(updateScrollButtons, 50);
    setTimeout(updateScrollButtons, 350);
  };

  // Add window resize listener
  useEffect(() => {
    const handleResize = () => {
      setTimeout(updateScrollButtons, 100);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Update scroll buttons when reviews load
  useEffect(() => {
    if (allreview.length > 0) {
      setTimeout(updateScrollButtons, 100);
    }
  }, [allreview]);

  return (
    <section className="relative flex flex-col">
      <SectionTitle title="Kind words from the people who hired me." />

      <div className="w-full relative">
        <div className="overflow-hidden">
          <div
            ref={scrollRef}
            className="flex overflow-x-auto scroll-smooth space-x-6 px-4 snap-x snap-mandatory hide-review-scrollbar"
            onScroll={updateScrollButtons}
          >
            {allreview.map((review) => (
              <div key={review._id} className="space-x-2 snap-center my-4">
                <ReviewCard review={review} />
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4 justify-center mt-4">
          <button
            onClick={() => scrollBy(-480)}
            disabled={!canScrollLeft}
            className={`bg-white shadow-md p-2 rounded-full z-10 transition-opacity duration-200 ${
              !canScrollLeft
                ? "opacity-10 cursor-not-allowed"
                : "opacity-100 hover:opacity-80"
            }`}
          >
            <ArrowLeft size={24} />
          </button>

          <button
            onClick={() => scrollBy(480)}
            disabled={!canScrollRight}
            className={`bg-white shadow-md p-2 rounded-full z-10 transition-opacity duration-200 ${
              !canScrollRight
                ? "opacity-10 cursor-not-allowed"
                : "opacity-100 hover:opacity-80"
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
