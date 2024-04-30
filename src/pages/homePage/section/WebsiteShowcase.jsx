import React, { useState, useEffect } from "react";
import client from "../../../client";
import SectionTitle from "../../../components/ui/SectionTitle";

const WebsiteShowcase = () => {
  const [allShowcase, setAllShowcase] = useState([]);

  useEffect(() => {
    client
      .fetch(
        `*[_type == "showcase"]{
        showcasename,
        order,
        rotate,
        image{
          asset->{
            _id,
            url
          }
        }
      }`
      )
      .then((data) => {
        data.sort((a, b) => parseInt(a.order) - parseInt(b.order));

        setAllShowcase(data);
      })
      .catch(console.error);
  }, []);

  return (
    <section className="w-full relative flex flex-col gap-[48px]  h-100vh mb-[240px]">
      <div className="sticky top-0">
        <SectionTitle title="Look's of some of the product I have worked on. " />
      </div>
      {allShowcase.map((showcase, index) => (
        <img
          key={index}
          src={showcase.image.asset.url}
          alt={showcase.showcasename}
          className=" flex w-full sticky rounded-[24px] p-[8px] mb-[240px] bg-base-white border-2 border-charcoal_grey-200 items-center justify-center drop-shadow-2xl"
          style={{
            top: `${240 + index}px`,
            zIndex: allShowcase.length + index,
            transform: `rotate(${parseInt(showcase.rotate) || 0}deg)`,
          }}
        />
      ))}
    </section>
  );
};

export default WebsiteShowcase;
