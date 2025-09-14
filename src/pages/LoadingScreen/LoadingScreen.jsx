import { useEffect, useState } from "react";

const LoadingScreen = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0);
  const [textAnimated, setTextAnimated] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Full heading text including spaces - same as HeroSection
  const headingText = "Hi, I'm Kiran Banstola";

  useEffect(() => {
    // Start text animation after a short delay
    const textTimer = setTimeout(() => {
      setTextAnimated(true);
    }, 500);

    // Progress bar animation starts after text animation begins
    const progressTimer = setTimeout(() => {
      let currentProgress = 0;
      const progressInterval = setInterval(() => {
        currentProgress += 1.5;
        setProgress(currentProgress);

        if (currentProgress >= 100) {
          clearInterval(progressInterval);

          // Start transition sequence after progress completes
          setTimeout(() => {
            setIsTransitioning(true);

            // Complete the loading after transition elements fade
            setTimeout(() => {
              if (onLoadingComplete) {
                onLoadingComplete();
              }
            }, 800);
          }, 500);
        }
      }, 40);
    }, 2000); // Start progress after text has time to animate

    return () => {
      clearTimeout(textTimer);
      clearTimeout(progressTimer);
    };
  }, [onLoadingComplete]);

  return (
    <>
      <div
        className="pre-loader"
        style={{
          ...preLoaderStyles,
          // Fade out the entire loading screen when transitioning
          opacity: isTransitioning ? 0 : 1,
          visibility: isTransitioning ? "hidden" : "visible",
          transition: isTransitioning
            ? "opacity 0.8s ease-out, visibility 0.8s ease-out"
            : "none",
        }}
      >
        <div className="loading-content" style={loadingContentStyles}>
          {/* Letter-by-letter animated text - exact same as HeroSection */}
          <div
            className="display-one font-normal overflow-hidden"
            style={textContainerStyles}
          >
            <div className="flex flex-wrap justify-center">
              {/* Map through each character, preserving spaces */}
              {headingText.split("").map((char, index) => (
                <span
                  key={`loading-char-${index}`}
                  className={`${
                    char === " " ? "w-2" : "" // Add width for spaces
                  } inline-block transform translate-y-full opacity-0 ${
                    textAnimated ? "animate-reveal-bottom" : ""
                  }`}
                  style={{
                    animationDelay: `${index * 0.04}s`,
                    color: "#000",
                    fontSize: "clamp(2rem, 8vw, 4rem)",
                    fontWeight: "normal",
                    letterSpacing: "1px",
                  }}
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </div>
          </div>

          {/* Progress bar container */}
          <div
            className="loading-bar-container"
            style={{
              ...loadingBarContainerStyles,
              opacity: isTransitioning ? 0 : 1,
              transform: isTransitioning ? "translateY(20px)" : "translateY(0)",
              transition: "all 0.6s ease-out",
            }}
          >
            <div
              className="loading-bar"
              style={{
                ...loadingBarStyles,
                width: `${progress}%`,
              }}
            />
          </div>

          {/* Loading percentage */}
          <div
            className="loading-percentage"
            style={{
              ...loadingPercentageStyles,
              opacity: progress > 0 && !isTransitioning ? 1 : 0,
              transform: isTransitioning ? "translateY(20px)" : "translateY(0)",
              transition: "all 0.6s ease-out",
            }}
          >
            {Math.round(progress)}%
          </div>
        </div>
      </div>

      {/* CSS for the reveal animation */}
      <style jsx>{`
        @keyframes reveal-bottom {
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .animate-reveal-bottom {
          animation: reveal-bottom 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)
            forwards;
        }

        .display-one {
          /* Add your display-one class styles here if needed */
          font-size: clamp(2rem, 8vw, 4rem);
          line-height: 1.1;
        }

        .w-2 {
          width: 0.5rem;
        }
      `}</style>
    </>
  );
};

// Styles
const preLoaderStyles = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100vh",
  background: "#fff",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  color: "#000",
  zIndex: 99999,
  overflow: "hidden",
};

const loadingContentStyles = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  fontFamily: '"PP Radio Grotesk", Arial, sans-serif',
  textAlign: "center",
  gap: "2rem",
  maxWidth: "90vw",
};

const textContainerStyles = {
  marginBottom: "3rem",
};

const loadingBarContainerStyles = {
  width: "clamp(250px, 50vw, 450px)",
  height: "2px",
  background: "#e5e5e5",
  borderRadius: "2px",
  overflow: "hidden",
  marginBottom: "1rem",
};

const loadingBarStyles = {
  height: "100%",
  background: "#ff0000",
  borderRadius: "2px",
  transition: "width 0.1s ease-out",
};

const loadingPercentageStyles = {
  fontSize: "0.875rem",
  color: "#666",
  letterSpacing: "1px",
  fontWeight: 400,
};

export default LoadingScreen;
