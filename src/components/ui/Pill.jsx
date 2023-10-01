import React from "react";

const Pill = ({ text, color }) => {
  // Define the CSS classes based on the color prop
  let bgColorClasses = "";

  switch (color) {
    case "red":
      bgColorClasses = " bg-red-100 text-red-800 border-[1.5px] border-red-800";
      break;
    case "yellow":
      bgColorClasses =
        "bg-yellow-100 text-yellow-800 border-[1.5px] border-yellow-800";
      break;
    case "green":
      bgColorClasses =
        "bg-green-100 text-green-800 border-[1.5px] border-green-800";
      break;
    case "orange":
      bgColorClasses =
        "bg-orange-100 text-orange-800 border-[1.5px] border-orange-800";
      break;
    case "blue":
      bgColorClasses =
        "bg-blue-100 text-blue-800 border-[1.5px] border-blue-800";
      break;

    default:
      bgColorClasses = "bg-primary-active/40 text-shade-white ";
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
