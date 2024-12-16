import ImageCardStack from "../../../components/ui/ImageStack";
import SectionTitle from "../../../components/ui/SectionTitle";
import image1 from "../../../assets/image/explore/image1.png";
import image2 from "../../../assets/image/explore/image2.webp";
import image3 from "../../../assets/image/explore/image3.png";
import image4 from "../../../assets/image/explore/image4.png";

const ExploreSection = () => {
  const images = [image1, image2, image3, image4];
  return (
    <section className=" flex flex-col items-center justify-center h-screen">
      <SectionTitle title="There's more to life than Designing." />
      <ImageCardStack images={images} />
    </section>
  );
};

export default ExploreSection;
