import React from "react";
import backgroundImage from "../assets/image/background.png"; // Import your background image

const BackgroundOverlay = () => {
  return (
    <div
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        height: "100%",
        width: "100%",
        mixBlendMode: "overlay",
        opacity: 0.4,
        pointerEvents: "none",
        position: "fixed",
        top: 0,
        zIndex: 90,
      }}
      aria-hidden="true"
    />
  );
};

export default BackgroundOverlay;
