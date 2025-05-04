import React, { useEffect, useRef } from "react";
import GradBlur from "../../../components/header/GradBlur";

const BlurredCanvasBackground = () => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Setup for high resolution
    const dpr = window.devicePixelRatio || 1;
    canvas.width = 2300 * dpr;
    canvas.height = 1400 * dpr;
    canvas.style.width = "100%";
    canvas.style.height = "40%";
    ctx.scale(dpr, dpr);

    const blobs = [];
    const blobCount = 10;
    for (let i = 0; i < blobCount; i++) {
      blobs.push({
        x: (Math.random() * canvas.width) / dpr,
        y: (Math.random() * canvas.height) / dpr,
        radius: 420 + Math.random() * 420,
        vx: (Math.random() - 0.5) * 5,
        vy: (Math.random() - 0.5) * 2,
      });
    }

    const animate = () => {
      // Use lighter blend mode for glowing effect
      ctx.globalCompositeOperation = "source-over";

      // Clear canvas each frame
      ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);

      blobs.forEach((blob) => {
        const gradient = ctx.createRadialGradient(
          blob.x,
          blob.y,
          0,
          blob.x,
          blob.y,
          blob.radius
        );

        // Multi-stop gradient matching the CSS color list
        // gradient.addColorStop(0, "rgba(255, 144, 4, 0.5)"); // #FF9004
        // gradient.addColorStop(0.33, "rgba(255, 46, 84, 0.5)"); // #FF2E54
        // gradient.addColorStop(0.66, "rgba(201, 89, 221, 0.5)"); // #C959DD
        // gradient.addColorStop(1, "rgba(8, 148, 255, 0.5)"); // #0894FF

        // Multi-stop gradient matching the CSS color list
        gradient.addColorStop(0, "rgba(250, 203, 14, 1)"); //
        gradient.addColorStop(0.5, "rgba(240, 107, 168, 0.3)"); //
        gradient.addColorStop(1, "rgba(120, 186, 230, 0.65)"); //
        // gradient.addColorStop(1, "rgba(8, 148, 255, 0.5)"); //

        ctx.beginPath();
        ctx.arc(blob.x, blob.y, blob.radius, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Update position
        blob.x += blob.vx;
        blob.y += blob.vy;

        // Bounce on canvas bounds
        const margin = blob.radius;
        if (blob.x - margin < 0 || blob.x + margin > canvas.width / dpr)
          blob.vx *= -1;
        if (blob.y - margin < 0 || blob.y + margin > canvas.height / dpr)
          blob.vy *= -1;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div className="absolute top-0 left-0 right-0 blur-[120px]  h-[620px] md:h-[800px] -z-10">
      <GradBlur />
      <canvas
        ref={canvasRef}
        style={{ width: "100%", height: "100%" }}
      ></canvas>
    </div>
  );
};

export default BlurredCanvasBackground;
