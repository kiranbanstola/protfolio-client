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
      <section className="flex flex-row p-[24px] hoverstate rounded-6 gap-6">
        <img src={badge} alt="" className=" h-10 sm:h-28 " />
        <div className="w-full flex flex-col gap-2">
          <div className="heading-three text-neutral-900">
            {certificateName}
          </div>
          <div className="flex flex-col ">
            <div className="body-one text-neutral-600">
              Provider: {providerName}
            </div>
            <div className="body-one text-neutral-600">
              Issued: {issuedDate}
            </div>
          </div>
        </div>
      </section>
    </a>
  );
};

export default CertificateCard;
