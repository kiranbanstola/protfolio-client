import React from "react";
import ImageViewer from "../../../components/ui/ImageViewer";
import HeadingDescCard from "../../../components/casestudy/HeadingDescCard";

const Research = ({ research }) => {
  if (!research) {
    return null;
  }

  return (
    <section className="flex flex-col gap-[48px]">
      {/* Overview */}
      {research?.overview && (
        <div className="flex flex-col gap-[8px]">
          <div className="sectionheading">Research Overview</div>
          <div className="sectiontagline">{research?.overview}</div>
        </div>
      )}

      {/* User Interview */}
      {research?.userInterview && (
        <div className="flex flex-col gap-[24px]">
          <div className="flex flex-col gap-[8px]">
            <div className="sectionsubheading">User Interview</div>
            <div className="sectionbody">
              {research?.userInterview.description}
            </div>
          </div>
          {research?.userInterview.outcome.map((outcome, index) => (
            <div key={index}>
              <ImageViewer src={outcome.image.asset.url} />
            </div>
          ))}
        </div>
      )}

      {/* Persona */}
      {research?.persona && (
        <div className="flex flex-col gap-[24px]">
          <div className="flex flex-col gap-[8px]">
            <div className="sectionsubheading">Persona</div>
            <div className="sectionbody">{research?.persona.description}</div>
          </div>
          {research?.persona.details.map((detail, index) => (
            <div key={index}>
              <ImageViewer src={detail.image.asset.url} />
            </div>
          ))}
        </div>
      )}
      {/* Pain Points */}
      {research?.painPoints && (
        <div className="flex flex-col gap-[24px]">
          <div className="sectionsubheading">Pain Points</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]">
            {research?.painPoints.map((point, index) => (
              <div key={index}>
                <HeadingDescCard
                  heading={point.heading}
                  description={point.description}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empathy Mapping */}
      {research?.empathyMapping && (
        <div className="flex flex-col gap-[24px]">
          <div className="flex flex-col gap-[8px]">
            <div className="sectionsubheading">Empathy Mapping</div>
            <div className="sectionbody">
              {research?.empathyMapping.description}
            </div>
          </div>
          {research?.empathyMapping.users.map((user, index) => (
            <div key={index}>
              <ImageViewer src={user.image.asset.url} />
            </div>
          ))}
        </div>
      )}

      {/* Competitive Analysis */}
      {research?.competitiveAnalysis && (
        <div className="flex flex-col gap-[24px]">
          <div className="flex flex-col gap-[8px]">
            <div className="sectionsubheading">Competitive Analysis</div>
            <div className="sectionbody">
              {research?.competitiveAnalysis.description}
            </div>
          </div>
          {research?.competitiveAnalysis.details.map((detail, index) => (
            <div key={index}>
              <ImageViewer src={detail.image.asset.url} />
            </div>
          ))}
        </div>
      )}

      {/* Secondary Research */}
      {research?.secondaryResearch && (
        <div className="flex flex-col gap-[24px]">
          <div className="flex flex-col gap-[8px]">
            <div className="sectionsubheading">Secondary Research</div>
            <div className="sectionbody">
              {research?.secondaryResearch.description}
            </div>
          </div>
          {research?.secondaryResearch.researchDetails.map((detail, index) => (
            <div key={index}>
              <ImageViewer src={detail.image.asset.url} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Research;
