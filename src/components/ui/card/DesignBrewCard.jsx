// DesignBrewCard.jsx
import { Play } from "@phosphor-icons/react";
import { useState, useRef } from "react";

const DesignBrewCard = ({ brew, videoalt }) => {
  const [isPlaying, setIsPlaying] = useState(true); // Auto-play on load
  const videoRef = useRef(null);

  // Format the date to "18 January 2026" format
  const formatDate = (dateString) => {
    // Handle all possible cases
    if (!dateString) {
      // Fallback to creation date if uploadDate doesn't exist
      if (brew._createdAt) {
        dateString = brew._createdAt;
      } else {
        return "Date not available";
      }
    }

    try {
      const date = new Date(dateString);

      // Check if date is valid
      if (isNaN(date.getTime())) {
        return "Invalid date";
      }

      // Format: "18 January 2026"
      const day = date.getDate();
      const month = date.toLocaleDateString("en-US", { month: "long" });
      const year = date.getFullYear();

      return `${day} ${month} ${year}`;
    } catch (error) {
      console.error("Error formatting date:", error);
      return "Date not available";
    }
  };

  // Toggle play/pause on click
  const handleVideoClick = (e) => {
    e.preventDefault(); // Prevent any default behavior

    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  return (
    <section className="flex flex-col gap-4 p-4 bg-white border-shadow rounded-[40px]">
      <div
        className="relative rounded-[24px] h-[420px] overflow-hidden border-shadow cursor-pointer"
        onClick={handleVideoClick}
      >
        {brew.video?.asset?.url ? (
          <>
            <video
              ref={videoRef}
              src={brew.video.asset.url}
              alt={videoalt}
              className="rounded-3xl h-full w-full object-scale-down object-center content-center inline-block z-0"
              autoPlay
              loop
              muted
              playsInline
              controls={false} // Hide controls
            />
            {/* Play/Pause indicator */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div
                className={`transition-all duration-300 ${isPlaying ? "opacity-0 scale-75" : "opacity-100 scale-100"}`}
              >
                <div className="bg-black/50 backdrop-blur-sm rounded-full p-4">
                  <Play size={48} weight="fill" className="text-white" />
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="rounded-[24px] h-full w-full bg-gray-200 flex items-center justify-center">
            <span className="text-gray-400">No video available</span>
          </div>
        )}
      </div>

      <div className="w-full flex flex-row gap-2 px-2 items-center z-20 h-fit">
        <div className="flex flex-col w-full gap-2">
          <div className="heading-three font-display text-neutral-900">
            {brew.name || "Untitled Design"}
          </div>
          <div className="body-one flex flex-row items-center gap-2 text-nowrap text-neutral-600">
            {formatDate(brew.uploadDate)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DesignBrewCard;
