import React from "react";

const UpperBlur = () => {
  return (
    <section className=" sticky top-0 left-0 right-0 z-[99999] flex flex-col bg-opacity-20 backdrop-blur-xl bg-white">
      <div className="h-8 bg-white w-full  bg-opacity-20 backdrop-blur-xl"></div>
      <div className="h-8 bg-white w-full bg-opacity-40 backdrop-blur-lg"></div>
      <div className="h-8 bg-white w-full bg-opacity-60 backdrop-blur-md"></div>
      <div className="h-8 bg-white w-full bg-opacity-80 backdrop-blur-sm"></div>
    </section>
  );
};

export default UpperBlur;
