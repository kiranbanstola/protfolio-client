// src/config.js
const config = {
  emailjs: {
    serviceId: process.env.REACT_APP_EMAIL_SERVICE_ID || "service_3w7tryf",
    contacttemplateId:
      process.env.REACT_APP_EMAIL_CONTACT_TEMPLATE_ID || "contact_form",
    reviewtemplateId:
      process.env.REACT_APP_EMAIL_REVIEW_TEMPLATE_ID || "submit_review",
    publicKey: process.env.REACT_APP_EMAIL_PUBLIC_KEY || "3pN4pPtE-4sH-iei9",
  },
};

export default config;
