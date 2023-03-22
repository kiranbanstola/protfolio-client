import React, { useState, useEffect } from "react";

const NepalTime = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const nepalTime = time.toLocaleString("en-US", {
    timeZone: "Asia/Kathmandu",
    hour12: false,
  });

  let message = "";
  const nepalHour = parseInt(nepalTime.split(",")[1]);
  if (nepalHour >= 22 || nepalHour < 6) {
    <img src="" alt="" />;
  } else {
    message = "Working";
  }

  return (
    <div className="card-16 p-[16px]">
      <div className=" body-one">{nepalTime}</div>
      <div className="">{message}</div>
    </div>
  );
};

export default NepalTime;
