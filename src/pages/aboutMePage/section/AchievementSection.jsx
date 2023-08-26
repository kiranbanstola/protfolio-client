import CertificateCard from "../../../components/ui/CertificateCard";
import SectionTitle from "../../../components/ui/SectionTitle";
import googleUX from "../../../assets/image/certificate/googleUX.png";
import edtpractitioner from "../../../assets/image/certificate/edtpractitioner.png";

const AchievementSection = () => {
  return (
    <section>
      <SectionTitle
        title="My Achievement"
        description="My achievements are showcasing commitment to excellence "
      />
      <section className="flex flex-col gap-[24px]">
        <CertificateCard
          badge={googleUX}
          certificateName="Google UX Design Certificate"
          providerName="Coursera"
          issuedDate="August 2023"
          link="
          https://www.coursera.org/account/accomplishments/specialization/certificate/SJ3JX8GQEYBV
          "
        />
        <CertificateCard
          badge={edtpractitioner}
          certificateName="Enterprise Design Thinking Practitioner"
          providerName="IBM"
          issuedDate="July 2023"
          link="https://www.credly.com/badges/5e6030b4-b11b-4254-997c-c6987c043325"
        />
      </section>
    </section>
  );
};

export default AchievementSection;
