import React from "react";
import dropdownItems from "./dropdownItems";

const DropdownMenu = () => {
  return (
    <div className="menubg">
      {dropdownItems.map((item, index) => (
        <a href={item.link} target="_blank" rel="noreferrer">
          <div key={index} className="menuoption">
            {item.icon}
            {item.name}
          </div>
        </a>
      ))}
    </div>
  );
};

export default DropdownMenu;
