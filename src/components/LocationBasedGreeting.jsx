import React, { useState, useEffect } from "react";

const TimeBasedGreeting = () => {
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    // Function to determine the greeting based on time of day
    const getGreeting = () => {
      const hour = new Date().getHours();

      if (hour >= 5 && hour < 12) {
        return "Good Morning,";
      } else if (hour >= 12 && hour < 18) {
        return "Good Afternoon,";
      } else {
        return "Good Evening,";
      }
    };

    // Set initial greeting
    setGreeting(getGreeting());

    // Optional: Update greeting if user keeps the page open across time boundaries
    const intervalId = setInterval(() => {
      setGreeting(getGreeting());
    }, 60000); // Check every minute

    // Clean up interval on component unmount
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="font-serif heading-two text-nowrap">{greeting} Myself </div>
  );
};

export default TimeBasedGreeting;
