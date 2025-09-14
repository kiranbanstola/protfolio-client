import React, { useState } from "react";

const Tooltip = ({ children, text, img }) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="relative inline-block">
      <div
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        // className="inline-block"
      >
        {children}
      </div>

      {isVisible && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 px-3 py-3 bg-gray-800 text-white text-sm rounded-[20px] shadow-lg z-50 min-w-max">
          {text}

          {img && (
            <div className="mt-2 h-32">
              <img
                src={img}
                alt={text}
                className="rounded-lg h-full object-cover"
              />
            </div>
          )}

          <div className="tooltip-arrow absolute top-full left-1/2 transform -translate-x-1/2 border-8 border-transparent border-t-gray-800"></div>
        </div>
      )}
    </div>
  );
};

export default Tooltip;
