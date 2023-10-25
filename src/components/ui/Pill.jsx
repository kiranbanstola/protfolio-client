import React from "react";

const Pill = ({ text, color }) => {
  // Define the CSS classes based on the color prop
  let bgColorClasses = "";

  switch (color) {
    case "red":
      bgColorClasses = " bg-red-100 text-red-800  ";
      break;
    case "yellow":
      bgColorClasses = "bg-yellow-100 text-yellow-800  ";
      break;
    case "green":
      bgColorClasses = "bg-green-100 text-green-800 ";
      break;
    case "orange":
      bgColorClasses = "bg-orange-100 text-orange-800 ";
      break;
    case "blue":
      bgColorClasses = "bg-blue-100 text-blue-800  ";
      break;
    case "neutral":
      bgColorClasses = "bg-[#DEE5E1] text-[#0C0F0D]  ";
      break;

    default:
      bgColorClasses = "bg-primary-active/30 text-white ";
      break;
  }

  return (
    <div
      className={`px-[10px] py-[4px] rounded-full h-fit w-fit font-avertaregular text-[14px] inline-block whitespace-nowrap  ${bgColorClasses}`}
    >
      {text}
    </div>
  );
};

export default Pill;
