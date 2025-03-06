import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import client from "../../../client";
import SectionTitle from "../../../components/ui/SectionTitle";

gsap.registerPlugin(ScrollTrigger);

const WebsiteShowcase = () => {
  const [allShowcase, setAllShowcase] = useState([]);
  const imgRefs = useRef([]);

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

  useEffect(() => {
    if (allShowcase.length > 0) {
      imgRefs.current.forEach((img, index) => {
        if (img) {
          const rotation = parseInt(allShowcase[index]?.rotate) || 0;

          gsap.fromTo(
            img,
            { scale: 0.4, rotate: 0 },
            {
              scale: 1.1,
              rotate: rotation,
              scrollTrigger: {
                trigger: img,
                start: "top 100%", // Start animation when the image is 80% into the viewport
                end: "top 0%", // End animation when it's 20% into the viewport
                scrub: true, // Smoothly animate with scroll
              },
            }
          );
        }
      });
    }
  }, [allShowcase]);

  return (
    <section className="w-full flex flex-col gap-8 justify-center sticky h-100vh mb-60">
      <span>
        <SectionTitle title="Some of the product I have worked on. " />
      </span>
      <span className="flex flex-col justify-center items-center w-full h-80vh sticky">
        {allShowcase.map((showcase, index) => (
          <img
            key={index}
            ref={(el) => (imgRefs.current[index] = el)}
            src={showcase.image.asset.url}
            alt={showcase.showcasename}
            className="flex md:max-w-[1140px] w-[full] sticky rounded-3xl p-2 mb-60 bg-neutral-50 border-2 border-neutral-200 items-center justify-center drop-shadow-2xl"
            style={{
              top: `${120 + index}px`,
              zIndex: allShowcase.length + index,
            }}
          />
        ))}
      </span>
    </section>
  );
};

export default WebsiteShowcase;
