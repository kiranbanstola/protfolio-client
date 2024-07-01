import React from "react";

const Pill = ({ text, color, invert = false }) => {
  // Define the CSS classes based on the color prop
  let bgColorClasses = "";
  let textColorClasses = "";

  switch (color) {
    case "red":
      bgColorClasses = invert ? " text-red-100 " : " bg-red-100 ";
      textColorClasses = invert ? " bg-red-800 " : " text-red-800 ";
      break;
    case "yellow":
      bgColorClasses = invert ? " text-yellow-100 " : " bg-yellow-100 ";
      textColorClasses = invert ? " bg-yellow-800 " : " text-yellow-800 ";
      break;
    case "green":
      bgColorClasses = invert ? " text-green-100 " : " bg-green-100 ";
      textColorClasses = invert ? " bg-green-800 " : " text-green-800 ";
      break;
    case "orange":
      bgColorClasses = invert ? " text-orange-100 " : " bg-orange-100 ";
      textColorClasses = invert ? " bg-orange-800 " : " text-orange-800 ";
      break;
    case "blue":
      bgColorClasses = invert ? " text-blue-100 " : " bg-blue-100 ";
      textColorClasses = invert ? " bg-blue-800 " : " text-blue-800 ";
      break;
    case "neutral":
      bgColorClasses = invert ? " text-neutral-100 " : " bg-neutral-100 ";
      textColorClasses = invert ? " bg-neutral-800 " : " text-neutral-800 ";
      break;
    default:
      bgColorClasses = invert ? " text-neutral-900 " : " bg-mint_green-400 ";
      textColorClasses = invert ? " bg-mint_green-400 " : " text-neutral-900 ";
      break;
  }

  return (
    <div
      className={`px-3 py-1 rounded-full h-fit w-fit body-one whitespace-nowrap ${bgColorClasses} ${textColorClasses}`}
    >
      {text}
    </div>
  );
};

export default Pill;
