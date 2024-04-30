import { useState } from "react";
import ReviewCard from "../../../components/ui/card/ReviewCard";
import SectionTitle from "../../../components/ui/SectionTitle";
import client from "../../../client";
import { useEffect } from "react";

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
        // console.log(data);
      })
      .catch(console.error);
  }, []);

  return (
    <section>
      <SectionTitle title="Kind words from the people who hired me." />

      <section className="grid grid-rows lg:grid-cols-3 md:grid-cols-2 gap-[24px]">
        {allreview && allreview.map((review) => <ReviewCard review={review} />)}
      </section>
    </section>
  );
};

export default ReviewSection;
