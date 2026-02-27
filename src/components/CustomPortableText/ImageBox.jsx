import createImageUrlBuilder from "@sanity/image-url";
import ImageViewer from "../ui/ImageViewer";
import React from "react";

const imageBuilder = createImageUrlBuilder({
  projectId: "khjra8wu",
  dataset: "production",
});

export const urlForImage = (source) => {
  if (!source || !source.asset || !source.asset._ref) {
    return undefined;
  }

  return imageBuilder.image(source).auto("format").fit("max").url();
};

export default function ImageBox({ image, alt = "Cover image" }) {
  const imageUrl = urlForImage(image);

  return <div>{imageUrl && <ImageViewer src={imageUrl} alt={alt} />}</div>;
}
