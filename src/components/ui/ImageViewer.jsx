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
        className="hover:cursor-zoom-in"
        onClick={toggleFullscreen}
      />
      {fullscreen && (
        <div
          className="fixed top-0 left-0 w-full h-full flex justify-center items-center z-50 "
          onClick={toggleFullscreen}
          onDrag={toggleFullscreen}
        >
          <img
            src={src}
            className="max-w-full max-h-full hover:cursor-zoom-out"
          />
        </div>
      )}
    </div>
  );
};

export default ImageViewer;
