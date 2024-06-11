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
    <section className="w-full  flex flex-col gap-[32px] justify-center sticky  h-100vh mb-[240px]">
      <span>
        <SectionTitle title="Some of the product I have worked on. " />
      </span>
      <span className=" flex flex-col justify-center items-center w-full h-80vh sticky">
        {allShowcase.map((showcase, index) => (
          <img
            key={index}
            src={showcase.image.asset.url}
            alt={showcase.showcasename}
            className=" flex md:max-w-[860px] w-[full] sticky rounded-[24px] p-[8px] mb-[240px] bg-charcoal_grey-50 border-2 border-charcoal_grey-200 items-center justify-center drop-shadow-2xl"
            style={{
              top: `${120 + index}px`,
              zIndex: allShowcase.length + index,
              transform: `rotate(${parseInt(showcase.rotate) || 0}deg)`,
            }}
          />
        ))}
      </span>
    </section>
  );
};

export default WebsiteShowcase;
