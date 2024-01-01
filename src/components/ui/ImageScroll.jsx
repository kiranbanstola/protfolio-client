import React, { useEffect, useRef, useState } from "react";
import MyButton from "./MyButton";
import { useNavigate } from "react-router-dom";
import client from "../../client";
import gsap, { ScrollTrigger } from "gsap/all";

const ImageScroll = () => {
  const [allimage, setAllImage] = useState([]);
  const navigate = useNavigate();
  const imageContainerRef = useRef();

  useEffect(() => {
    client
      .fetch(
        `*[_type == "carousel"] {
          title,
          firstimage[] {
            imagename,
            image {
              asset-> {
                _id,
                url
              }
            }
          },
          secondimage[] {
            imagename,
            image {
              asset-> {
                _id,
                url
              }
            }
          },
        }`
      )
      .then((data) => {
        setAllImage(data);
      })
      .catch(console.error);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = imageContainerRef.current;

    const firstImages = document.querySelectorAll(".left img");
    const secondImages = document.querySelectorAll(".right img");

    firstImages.forEach((image) => {
      gsap.to(image, {
        ease: "none",
        x: () => -(container.scrollWidth - window.innerWidth),
        scrollTrigger: {
          trigger: container,
          start: "top-=500px center",
          end: "bottom+=500px center",
          scrub: 10,
          invalidateOnRefresh: true,
          // markers: true,
        },
      });
    });
    secondImages.forEach((image) => {
      gsap.to(image, {
        ease: "none",
        x: () => container.scrollWidth - window.innerWidth,
        scrollTrigger: {
          trigger: container,
          start: "top-=500px center",
          end: "bottom+=500px center",
          scrub: 10,
          invalidateOnRefresh: true,
          // markers: true,
        },
      });
    });
  }, [allimage]);

  return (
    <div
      className="img-carousel my-[120px] flex flex-col gap-[48px] justify-center overflow-x-hidden"
      ref={imageContainerRef}
    >
      {allimage.map((post, index) => (
        <React.Fragment key={index}>
          {post.firstimage && (
            <div className="left flex flex-row justify-center gap-[48px]">
              {post.firstimage.map((image, i) => (
                <img
                  key={i}
                  src={image.image.asset.url}
                  alt={image.imagename}
                  className="lg:w-[460px] md:w-[380px] sm:w-[300px] w-[240px]"
                />
              ))}
            </div>
          )}
          {post.secondimage && (
            <div className="left flex flex-row justify-center gap-[48px]">
              {post.secondimage.map((image, i) => (
                <img
                  key={i}
                  src={image.image.asset.url}
                  alt={image.imagename}
                  className="lg:w-[460px] md:w-[380px] sm:w-[300px] w-[240px]"
                />
              ))}
            </div>
          )}
        </React.Fragment>
      ))}
      <span className="flex w-full justify-center items-start ">
        <MyButton type="primarybutton" onClick={() => navigate("/works")}>
          Explore Work
        </MyButton>
      </span>
    </div>
  );
};

export default ImageScroll;
