import React from "react";

const Pill = ({ text, color }) => {
  // Define the CSS classes based on the color prop
  let bgColorClasses = "";

  switch (color) {
    case "red":
      bgColorClasses = " bg-red-100 text-red-500 border-[1.5px] border-red-500";
      break;
    case "yellow":
      bgColorClasses =
        "bg-yellow-100 text-yellow-500 border-[1.5px] border-yellow-500";
      break;
    case "green":
      bgColorClasses =
        "bg-green-100 text-green-500 border-[1.5px] border-green-500";
      break;
    case "orange":
      bgColorClasses =
        "bg-orange-100 text-orange-500 border-[1.5px] border-orange-500";
      break;
    case "blue":
      bgColorClasses =
        "bg-blue-100 text-blue-500 border-[1.5px] border-blue-500";
      break;
    case "dark":
      bgColorClasses = "bg-primary-active/40 text-shade-white ";
      break;

    default:
      bgColorClasses =
        "bg-gray-100 text-gray-500 border-[1.5px] border-gray-300";
      break;
  }

  return (
    <div
      className={`px-[10px] py-[4px] rounded-full h-fit w-fit body-two inline-block whitespace-nowrap  ${bgColorClasses}`}
    >
      {text}
    </div>
  );
};

export default Pill;
