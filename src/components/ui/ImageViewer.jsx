import { useState, useEffect } from "react";

const ImageViewer = ({ src }) => {
  const [fullscreen, setFullscreen] = useState(false);

  const toggleFullscreen = () => {
    setFullscreen(!fullscreen);
  };

  useEffect(() => {
    const closeFullscreenOnScroll = () => {
      if (fullscreen) {
        setFullscreen(false);
      }
    };

    window.addEventListener("scroll", closeFullscreenOnScroll);
    return () => {
      window.removeEventListener("scroll", closeFullscreenOnScroll);
    };
  }, [fullscreen]);

  return (
    <div
      onClick={toggleFullscreen}
      className={`hover:cursor-zoom-in flex justify-center items-center transition-all  origin-center ease-[cubic-bezier(.14, .78, .89, .35)] duration-[600ms] ${
        fullscreen
          ? "fixed inset-0  w-full h-full z-50  scale-100  lg:scale-105 xl:scale-[130%] 2xl:scale-[140%] bg-background-neutral/80"
          : "relative scale-100"
      }`}
    >
      <img src={src} alt="" />
    </div>
  );
};

export default ImageViewer;
