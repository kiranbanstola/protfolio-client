import "./CardHover.css";
import React, { useRef, useEffect, useState } from "react";

const BookTemplate = ({ coverimage }) => {
  const imageRef = useRef(null);
  const [imageHeight, setImageHeight] = useState(0);

  useEffect(() => {
    const updateImageHeight = () => {
      if (imageRef.current) {
        setImageHeight(imageRef.current.offsetHeight);
      }
    };

    updateImageHeight(); // Update height initially

    // Attach an event listener for image load
    const imgElement = imageRef.current;
    if (imgElement) {
      imgElement.addEventListener("load", updateImageHeight);
    }

    // Cleanup the event listener on unmount
    return () => {
      if (imgElement) {
        imgElement.removeEventListener("load", updateImageHeight);
      }
    };
  }, [coverimage]);

  return (
    <div className="cards flex gap-[16px] h-full w-full items-center justify-center">
      <div
        className="card w-[180px]  rounded-[16px] cursor-pointer relative"
        style={{ height: imageHeight }}
      >
        <div
          className="absolute top-0 left-0 right-0 z-0"
          style={{ height: imageHeight }}
        >
          <div className="book-inside h-full"></div>
        </div>
        <div
          className="absolute top-0 left-0 right-0 z-30"
          style={{ height: imageHeight }}
        >
          <div className="effect h-full"></div>
          <div className="light h-full"></div>
        </div>
        <div className="card-fg absolute backdrop-blur-[48px] items-end text-white origin-top-left transition duration-300 rounded-r-[12px] overflow-hidden z-20">
          <img
            ref={imageRef}
            src={coverimage}
            alt=""
            className="w-[200px]"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
};

export default BookTemplate;
