import { useEffect, useState, useRef } from "react";
import PageView from "../../components/pageView/PageView";
import FigmaKit from "../../components/ui/card/FigmaKit";
import SectionTitle from "../../components/ui/SectionTitle";
import SEOComponent from "../../components/seo/SEOComponent";
import client from "../../client.js";
import FigmaKitSkeleton from "../../components/skeletonLoading/FigmaKitSkeleton.jsx";

const ResourcesPage = () => {
  const [allresources, setallresources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hoveredCard, setHoveredCard] = useState(null);

  // Refs for each card to apply magnetic effect
  const cardRefs = useRef({});

  useEffect(() => {
    client
      .fetch(
        `*[_type == "resources"]{
          _id,
          name,
          link,
          downloads,
          buttonlabel,
            image{
              asset->{
                _id,
                url
              },
          },
        }`
      )
      .then((data) => {
        data.sort((a, b) => parseInt(b.downloads) - parseInt(a.downloads));
        setallresources(data);
        setLoading(false);
      })
      .catch(console.error);
  }, []);

  // Handle magnetic effect
  const handleMouseMove = (e, resourceId) => {
    if (!cardRefs.current[resourceId]) return;

    const card = cardRefs.current[resourceId];
    const rect = card.getBoundingClientRect();

    // Calculate center of the card
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Calculate distance from mouse to center (limited to 10px max for movement)
    const maxDistance = 8;
    const distanceX = Math.min(
      Math.max((e.clientX - centerX) * 0.2, -maxDistance),
      maxDistance
    );
    const distanceY = Math.min(
      Math.max((e.clientY - centerY) * 0.2, -maxDistance),
      maxDistance
    );

    // Calculate rotation based on mouse position relative to card
    const rotateY = ((e.clientX - centerX) / (rect.width / 2)) * 5; // Max 5 degrees
    const rotateX = -((e.clientY - centerY) / (rect.height / 2)) * 5; // Max 5 degrees

    // Apply transform directly
    card.style.transform = `translate3d(${distanceX}px, ${distanceY}px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  // Reset card position when not hovering
  const resetPosition = (resourceId) => {
    if (!cardRefs.current[resourceId]) return;

    cardRefs.current[resourceId].style.transform =
      "translate3d(0, 0, 0) rotateX(0) rotateY(0)";
  };

  // Title blur effect
  const blurTitleWhenCardHovered = hoveredCard ? "blur-md" : "";

  return (
    <PageView>
      <SEOComponent
        title="Resources - Kiran Banstola"
        description="I made some useful UI Kits for designers of all levels that helps you speed up and spice up your designs."
      />

      <div
        className={`transition-all duration-300 ${blurTitleWhenCardHovered}`}
      >
        <SectionTitle
          title="Resources Helpful for you"
          description="Some useful UI Kits for designers of all levels that helps you speed up and spice up your designs."
        />
      </div>

      {loading ? (
        <section className="grid grid-rows lg:grid-cols-3 md:grid-cols-2 gap-6">
          <FigmaKitSkeleton />
          <FigmaKitSkeleton />
          <FigmaKitSkeleton />
        </section>
      ) : (
        <section className="grid grid-rows md:grid-cols-2 place-content-stretch gap-16">
          {allresources &&
            allresources.map((resources) => (
              <a
                key={resources._id || resources.name}
                href={resources.link}
                target="_blank"
                rel="noreferrer"
              >
                <div
                  className={`cursor-pointer relative perspective-1000 ${
                    hoveredCard && hoveredCard !== resources._id
                      ? "blur-lg"
                      : ""
                  }`}
                  ref={(el) => (cardRefs.current[resources._id] = el)}
                  onMouseEnter={() => setHoveredCard(resources._id)}
                  onMouseLeave={() => {
                    setHoveredCard(null);
                    resetPosition(resources._id);
                  }}
                  onMouseMove={(e) => handleMouseMove(e, resources._id)}
                  style={{
                    transition:
                      "all 0.3s cubic-bezier(0.33, 1, 0.68, 1), transform 0.3s cubic-bezier(0.33, 1, 0.68, 1), filter 0.3s cubic-bezier(0.33, 1, 0.68, 1)",
                    transformStyle: "preserve-3d",
                  }}
                >
                  <FigmaKit
                    resources={resources}
                    imgalt={resources.name || "UI Kit"}
                  />
                </div>
              </a>
            ))}
        </section>
      )}
    </PageView>
  );
};

export default ResourcesPage;
