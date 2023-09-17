import React, { useEffect, useState } from "react";

const GalleryGroup = ({ bookData }) => {
  const [galleryItems, setGalleryItems] = useState([]);

  useEffect(() => {
    const initialGalleryItems = bookData.map((book, index) => ({
      spineSrc: book.spineImage,
      coverSrc: book.coverImage,
      isHovered: index === 0,
      flex: index === 0 ? "1 1 100%" : "0 1 70px",
    }));
    setGalleryItems(initialGalleryItems);
  }, [bookData]);

  const handleItemMouseEnter = (index) => {
    setGalleryItems((prevItems) =>
      prevItems.map((item, i) => ({
        ...item,
        isHovered: i === index,
        flex: i === index ? "1 1 100%" : "0 1 70px",
      }))
    );
  };

  const handleMouseMove = (e) => {
    const galleryContainer = document.querySelector(".gallerycontainer");
    const indicator = document.querySelector(".indicator");
    const leftPosition =
      e.clientX - galleryContainer.getBoundingClientRect().left;
    indicator.style.left = `${leftPosition}px`;
  };

  return (
    <section
      className="gallerycontainer relative origin-center w-full flex justify-center"
      style={{
        margin: "0 auto 2em auto",
        padding: "1em 0.5em",
      }}
      onMouseMove={handleMouseMove}
    >
      <div className="indicator absolute top-0 left-0 w-[5px] h-[5px] bg-black rounded-full transition-all duration-[1ms] ease-[cubic-bezier(0.075, 0.82, 0.165, 1)]"></div>
      <div className="gallery flex justify-around w-full overflow-hidden">
        {galleryItems.map((item, index) => (
          <div
            className="gallery-item flex justify-center items-center bg-background-default h-[400px] overflow-hidden "
            key={index}
            style={{
              flex: item.flex,
              margin: "0 5px",
              transition: "flex 1s cubic-bezier(0.075, 0.82, 0.165, 1)",
            }}
            onMouseEnter={() => handleItemMouseEnter(index)}
          >
            <img
              src={item.isHovered ? item.coverSrc : item.spineSrc}
              alt=""
              className="w-full h-full object-contain transform-[scale(2)]"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default GalleryGroup;
