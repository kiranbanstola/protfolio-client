import React from "react";
import { createImageUrlBuilder } from "@sanity/image-url";

const ImageBox = ({
  image,
  alt = "Cover image",
  width = 3500,
  height = 2000,
  size = "100vw",
  classesWrapper,
}) => {
  const dataset = "test"; // Replace with your dataset
  const projectId = "khjra8wu"; // Replace with your project ID

  const imageBuilder = createImageUrlBuilder({
    projectId: projectId || "",
    dataset: dataset || "",
  });

  const imageUrl =
    image && imageBuilder.image(image).auto("format").fit("max").url();

  return (
    <div
      className={`w-full overflow-hidden rounded-[3px] bg-gray-50 ${classesWrapper}`}
    >
      {imageUrl && (
        <img
          className="absolute h-full w-full"
          alt={alt}
          width={width}
          height={height}
          sizes={size}
          src={imageUrl}
        />
      )}
    </div>
  );
};

export default ImageBox;
