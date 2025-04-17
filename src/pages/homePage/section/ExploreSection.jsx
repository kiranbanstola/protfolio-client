import ImageCardStack from "../../../components/ui/ImageStack";
import SectionTitle from "../../../components/ui/SectionTitle";
import image1 from "../../../assets/image/explore/image1.png";
// import image2 from "../../../assets/image/explore/image2.webp";
import image3 from "../../../assets/image/explore/image3.png";
import image4 from "../../../assets/image/explore/image4.png";
import image5 from "../../../assets/image/explore/image5.png";
import image6 from "../../../assets/image/explore/image6.jpg";
import image7 from "../../../assets/image/explore/image7.jpg";

const ExploreSection = () => {
  const images = [image1, image3, image4, image5, image6, image7];
  return (
    <section className=" flex flex-col items-center justify-center  my-96 gap-40">
      <SectionTitle title="There's more to life than just Design." />
      <ImageCardStack images={images} />
    </section>
  );
};

export default ExploreSection;
