import { useEffect, useState, useRef } from "react";
import PageView from "../../components/pageView/PageView.jsx";
import SectionTitle from "../../components/ui/SectionTitle.jsx";
import SEOComponent from "../../components/seo/SEOComponent.jsx";
import DesignBrewCard from "../../components/ui/card/DesignBrewCard.jsx";
import client from "../../client.js";

const DesignBrewPage = () => {
  const [designBrews, setDesignBrews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hoveredCard, setHoveredCard] = useState(null);

  const cardRefs = useRef({});

  useEffect(() => {
    client
      .fetch(
        `*[_type == "designbrew"] | order(uploadDate desc){
        _id,
        _createdAt,
        name,
        uploadDate,
        video{
          asset->{
            _id,
            url
          },
        },
      }`,
      )
      .then((data) => {
        setDesignBrews(data);
        setLoading(false);
      })
      .catch(console.error);
  }, []);

  const handleMouseMove = (e, brewId) => {
    if (!cardRefs.current[brewId]) return;

    const card = cardRefs.current[brewId];
    const rect = card.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const maxDistance = 12;
    const distanceX = Math.min(
      Math.max((e.clientX - centerX) * 0.2, -maxDistance),
      maxDistance,
    );
    const distanceY = Math.min(
      Math.max((e.clientY - centerY) * 0.2, -maxDistance),
      maxDistance,
    );

    const rotateY = ((e.clientX - centerX) / (rect.width / 2)) * 5;
    const rotateX = -((e.clientY - centerY) / (rect.height / 2)) * 5;

    card.style.transform = `translate3d(${distanceX}px, ${distanceY}px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const resetPosition = (brewId) => {
    if (!cardRefs.current[brewId]) return;
    cardRefs.current[brewId].style.transform =
      "translate3d(0, 0, 0) rotateX(0) rotateY(0)";
  };

  return (
    <PageView>
      <SEOComponent
        title="Design Brew - Kiran Banstola"
        description="Explore the interfaces I've designed during my work experience with various teams and projects."
      />

      <SectionTitle
        title="Interactions"
        description="Trying some interaction with brew"
      />

      {loading ? (
        <section className="grid grid-rows md:grid-cols-2 lg:grid-cols-3 place-content-stretch gap-8">
          <span className="opacity-80">
            <div className="bg-neutral-200 animate-pulse rounded-[40px] h-80"></div>
          </span>
          <span className="opacity-60">
            <div className="bg-neutral-200 animate-pulse rounded-[40px] h-80"></div>
          </span>
          <span className="opacity-40">
            <div className="bg-neutral-200 animate-pulse rounded-[40px] h-80"></div>
          </span>
        </section>
      ) : (
        <section className="grid grid-rows md:grid-cols-2 place-content-stretch gap-4">
          {designBrews &&
            designBrews.map((brew) => (
              <div
                key={brew._id}
                className={`cursor-pointer relative perspective-1000 ${
                  hoveredCard && hoveredCard !== brew._id ? "opacity-50" : ""
                }`}
                ref={(el) => (cardRefs.current[brew._id] = el)}
                onMouseEnter={() => setHoveredCard(brew._id)}
                onMouseLeave={() => {
                  setHoveredCard(null);
                  resetPosition(brew._id);
                }}
                onMouseMove={(e) => handleMouseMove(e, brew._id)}
                style={{
                  transition:
                    "all 0.3s cubic-bezier(0.33, 1, 0.68, 1), transform 0.3s cubic-bezier(0.33, 1, 0.68, 1), filter 0.3s cubic-bezier(0.33, 1, 0.68, 1)",
                  transformStyle: "preserve-3d",
                }}
              >
                <DesignBrewCard
                  brew={brew}
                  videoalt={brew.name || "Design Preview"}
                />
              </div>
            ))}
        </section>
      )}
    </PageView>
  );
};

export default DesignBrewPage;
