import React from "react";

const CertificateCard = ({
  badge,
  certificateName,
  providerName,
  issuedDate,
  link,
}) => {
  return (
    <a href={link} target="_blank" rel="noreferrer">
      <section className="flex flex-row p-[24px] hoverstate rounded-[24px] gap-[24px]">
        <img src={badge} alt="" className=" h-[80px] sm:h-[100px] " />
        <div className="w-full flex flex-col gap-[8px]">
          <div className="heading-three text-charcoal_grey-900">
            {certificateName}
          </div>
          <div className="flex flex-col ">
            <div className="body-one text-charcoal_grey-600">
              Provider: {providerName}
            </div>
            <div className="body-one text-charcoal_grey-600">
              Issued: {issuedDate}
            </div>
          </div>
        </div>
      </section>
    </a>
  );
};

export default CertificateCard;
