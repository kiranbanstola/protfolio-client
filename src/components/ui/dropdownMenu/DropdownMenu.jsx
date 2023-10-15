import React from "react";
import dropdownItems from "./dropdownItems"; // Import the dropdownItems array

const DropdownMenu = () => {
  return (
    <div className="bg-background-neutral w-[180px] p-[6px] rounded-[16px] menubg">
      {dropdownItems.map((item, index) => (
        <div key={index}>
          {item.openInNewTab ? (
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer" // Add rel attribute for security
            >
              <span className="menuoption">
                {item.icon}
                <span className="body-one text-content-secondary">
                  {item.name}
                </span>
              </span>
            </a>
          ) : (
            <a href={item.link}>
              <span className="menuoption">
                {item.icon}
                <span className="body-one text-content-secondary">
                  {item.name}
                </span>
              </span>
            </a>
          )}
        </div>
      ))}
    </div>
  );
};

export default DropdownMenu;
