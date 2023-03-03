import React from "react";
import "./TextBrush.css";

const TextBrush = ({ text }) => {
  return (
    <div className="relative inline-block">
      <span>{text}</span>
      <span className="absolute bottom-0 left-0 h-1 w-full bg-indigo-500 transition duration-500 ease-in-out transform">
        <span className="inline-block h-full bg-indigo-500 animate-brushing" />
      </span>
    </div>
  );
};

export default TextBrush;
