import { useState } from "react";

const ImageViewer = ({ src }) => {
  const [fullscreen, setFullscreen] = useState(false);

  const toggleFullscreen = () => {
    setFullscreen(!fullscreen);
  };

  return (
    <div className="relative ">
      <img
        src={src}
        alt=""
        className={`hover:cursor-zoom-in transition ease-in-out delay-150 ${
          fullscreen ? "hidden" : ""
        }`}
        onClick={toggleFullscreen}
        onScroll={toggleFullscreen}
      />
      {fullscreen && (
        <div
          className="fixed top-0 left-0 w-full h-screen  flex justify-center items-center z-50 bg-neutral-0/90 transition-opacity duration-300"
          onClick={toggleFullscreen}
          onDrag={toggleFullscreen}
        >
          <img
            src={src}
            alt=""
            className="min-w-full  hover:cursor-zoom-out "
          />
        </div>
      )}
    </div>
  );
};

export default ImageViewer;
