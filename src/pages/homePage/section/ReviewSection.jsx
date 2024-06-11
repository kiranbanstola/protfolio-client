import { useState, useEffect } from "react";
import ReviewCard from "../../../components/ui/card/ReviewCard";
import SectionTitle from "../../../components/ui/SectionTitle";
import client from "../../../client";

const ReviewSection = () => {
  const [allreview, setallreview] = useState([]);

  useEffect(() => {
    client
      .fetch(
        `*[_type == "review"]{
          order,
          image{
            asset->{
              _id,
              url
            },
          },
          username,
          rolecompany,
          message{
            overview[]{
              ...,
              _type == "block" => {
                ...,
              },
              type == "image" => {
                ...,
                asset->
              }
            },
          },
        }`
      )
      .then((data) => {
        data.sort((a, b) => parseInt(a.order) - parseInt(b.order));
        setallreview(data);
      })
      .catch(console.error);
  }, []);

  return (
    <section>
      <SectionTitle title="Kind words from the people who hired me." />

      <section className="grid grid-rows lg:grid-cols-3 md:grid-cols-2 gap-[24px]">
        {allreview &&
          allreview.map((review, index) => (
            <div
              key={review._id}
              className={`transform transition-transform duration-300 ${
                index % 2 === 0 ? "-rotate-2" : "rotate-2"
              } hover:rotate-0`}
            >
              <ReviewCard review={review} />
            </div>
          ))}
      </section>
    </section>
  );
};

export default ReviewSection;
