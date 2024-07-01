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
    <section className="w-full  flex flex-col gap-8 justify-center sticky  h-100vh mb-60">
      <span>
        <SectionTitle title="Some of the product I have worked on. " />
      </span>
      <span className=" flex flex-col justify-center items-center w-full h-80vh sticky">
        {allShowcase.map((showcase, index) => (
          <img
            key={index}
            src={showcase.image.asset.url}
            alt={showcase.showcasename}
            className=" flex md:max-w-[860px] w-[full] sticky rounded-3xl p-2 mb-60 bg-neutral-50 border-2 border-neutral-200 items-center justify-center drop-shadow-2xl"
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
