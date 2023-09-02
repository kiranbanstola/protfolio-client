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
      <section className="flex flex-row p-[24px] card-24 gap-[24px]">
        <img src={badge} alt="" className=" h-[80px] sm:h-[120px] " />
        <div className="w-full flex flex-col gap-[16px]">
          <div className="heading-four text-content-primary">
            {certificateName}
          </div>
          <div className="flex flex-col gap-[4px]">
            <div className="body-one text-content-tertiary">
              Provider: {providerName}
            </div>
            <div className="body-one text-content-tertiary">
              Issued: {issuedDate}
            </div>
          </div>
        </div>
      </section>
    </a>
  );
};

export default CertificateCard;
