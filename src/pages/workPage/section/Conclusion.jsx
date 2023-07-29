import React from "react";

const Conclusion = ({ takeaways }) => {
  return (
    <div>
      {/* Takeaways */}
      {takeaways && (
        <div className="flex flex-col gap-[48px]">
          <div className="heading-two text-neutral-800 ">Takeaways</div>
          {takeaways.map((map, index) => (
            <div key={index}>
              <div className="heading-four text-neutral-800">
                {map.subheading}
              </div>
              <div className="body-one text-neutral-700">{map.description}</div>
              <div className="body-one italic text-center text-neutral-600">
                {map.quote}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Conclusion;
