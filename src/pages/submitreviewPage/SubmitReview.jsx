import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import emailjs from "@emailjs/browser";
import { ArrowUp, PaperPlaneTilt } from "@phosphor-icons/react";
import MyButton from "../../components/ui/MyButton";
import BlurredCanvasBackground from "../../components/BlurredCanvasBackground";
import SEOComponent from "../../components/seo/SEOComponent";
import { Drawer } from "vaul";
import config from "../../config";

const SubmitReview = () => {
  const navigate = useNavigate();
  const form = useRef();
  const [isOpen, setIsOpen] = useState(true);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [userResponses, setUserResponses] = useState({
    clientDetail: "",
    detailedReview: "",
    shareConsent: "yes",
  });

  const steps = [
    {
      title: "Client Details",
      description:
        "Could you please provide your Name and Role and the Project or Company name we worked together on?",
      placeholder: "e.g. John Doe, Founder of Acme Inc",
      field: "clientDetail",
      required: true,
      validate: (value) =>
        value.trim().length >= 3 ||
        "Please provide your details (minimum 3 characters)",
    },
    {
      title: "Detailed Review",
      description:
        "I'd appreciate if you could provide a detailed review of our collaboration. Please share your thoughts on the quality of my work, communication, professionalism, and any other relevant aspects.",
      placeholder: "Share your review here...",
      field: "detailedReview",
      required: true,
      validate: (value) =>
        value.trim().length >= 10 ||
        "Please provide a detailed review (minimum 10 characters)",
    },

    {
      title: "Consent",
      description:
        "With your permission, I would like to share your review (along with your name and role) on my website or portfolio to showcase my work. Would you be comfortable with that?",
      field: "shareConsent",
      required: true,
    },
  ];

  // Handle consent change
  const handleConsentChange = (value) => {
    setUserResponses((prev) => ({
      ...prev,
      shareConsent: value,
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserResponses((prev) => ({ ...prev, [name]: value }));

    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validateCurrentStep = () => {
    const currentStepData = steps[currentStep];
    const field = currentStepData.field;
    const value = userResponses[field];

    if (currentStepData.required && (!value || value.trim() === "")) {
      setErrors({ [field]: `${currentStepData.title} is required` });
      return false;
    }

    if (currentStepData.validate && value) {
      const validationResult = currentStepData.validate(value);
      if (validationResult !== true) {
        setErrors({ [field]: validationResult });
        return false;
      }
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate current step
    if (!validateCurrentStep()) {
      return;
    }

    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      return;
    }

    // Submit form
    setIsSubmitting(true);

    // Prepare template parameters with proper formatting
    const templateParams = {
      client_detail: userResponses.clientDetail,
      detailed_review: userResponses.detailedReview,
      share_consent_message:
        userResponses.shareConsent === "yes"
          ? "The client has given consent to share this review."
          : "The client has not given consent to share this review.",
      submission_date: new Date().toLocaleDateString(),
    };

    try {
      await emailjs.send(
        config.emailjs.serviceId,
        config.emailjs.reviewtemplateId,
        templateParams,
        config.emailjs.publicKey,
      );

      // Redirect to home with success message
      navigate("/", {
        state: {
          notification: {
            type: "success",
            message:
              "Thank you for your review! Your feedback is greatly appreciated.",
          },
        },
      });
    } catch (error) {
      console.error("Email sending error:", error);
      setErrors({ submit: "Failed to submit review. Please try again." });
      setIsSubmitting(false);
    }
  };

  // Consent Radio Component
  const ConsentRadio = ({ value, onConsentChange }) => {
    return (
      <div className="flex flex-col space-y-3">
        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="radio"
            name="consent"
            value="yes"
            checked={value === "yes"}
            onChange={() => onConsentChange("yes")}
            className="w-5 h-5 text-blue-600"
          />
          <span className="text-lg">
            Yes, I give permission to share my review
          </span>
        </label>

        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="radio"
            name="consent"
            value="no"
            checked={value === "no"}
            onChange={() => onConsentChange("no")}
            className="w-5 h-5 text-blue-600"
          />
          <span className="text-lg">No, please keep my review private</span>
        </label>
      </div>
    );
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <Drawer.Root open={isOpen} onOpenChange={setIsOpen} dismissible={false}>
      <SEOComponent title="Submit Review - Kiran Banstola" />
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/40" />
        <Drawer.Content className="bg-white flex flex-col fixed bottom-0 left-0 right-0 top-0 h-full z-[100]">
          {/* Add proper accessibility attributes */}
          <Drawer.Title className="sr-only">Submit a Review</Drawer.Title>
          <Drawer.Description className="sr-only">
            Form to submit a review for Kiran Banstola
          </Drawer.Description>

          <div className="p-4 md:p-6 h-full overflow-y-auto">
            <div className="flex flex-col w-full h-full justify-center items-center">
              <div className="relative w-full h-full max-w-[1280px] p-4 md:p-6">
                <form
                  ref={form}
                  onSubmit={handleSubmit}
                  className="flex flex-col-reverse md:flex-row gap-8 h-full"
                >
                  <div className="space-y-8 flex flex-col w-full h-full md:w-3/5">
                    <div className="flex flex-col gap-4 font-heading tagline h-full">
                      <div className="mb-2">
                        <div className="text-sm text-neutral-500">
                          Step {currentStep + 1} of {steps.length}
                        </div>
                        <h3 className="font-bold text-xl">
                          {steps[currentStep].title}
                        </h3>
                      </div>

                      <p className="text-neutral-700">
                        {steps[currentStep].description}
                      </p>

                      {/* Dynamic form fields based on current step */}
                      {currentStep === 0 && (
                        <div className="w-full">
                          <input
                            type="text"
                            name="clientDetail"
                            value={userResponses.clientDetail}
                            onChange={handleChange}
                            className={`w-full bg-inherit rounded-lg border-2 ${
                              errors.clientDetail
                                ? "border-red-400 focus:border-red-500"
                                : "border-neutral-300 focus:border-neutral-600"
                            } p-3 focus:outline-none transition-colors`}
                            placeholder={steps[currentStep].placeholder}
                            aria-invalid={
                              errors.clientDetail ? "true" : "false"
                            }
                            aria-describedby={
                              errors.clientDetail
                                ? "clientDetail-error"
                                : undefined
                            }
                          />
                          {errors.clientDetail && (
                            <p
                              id="clientDetail-error"
                              className="mt-1 text-sm text-red-500"
                            >
                              {errors.clientDetail}
                            </p>
                          )}
                        </div>
                      )}

                      {currentStep === 1 && (
                        <div className="w-full">
                          <textarea
                            name="detailedReview"
                            value={userResponses.detailedReview}
                            onChange={handleChange}
                            rows={6}
                            className={`w-full bg-inherit rounded-lg border-2 ${
                              errors.detailedReview
                                ? "border-red-400 focus:border-red-500"
                                : "border-neutral-300 focus:border-neutral-600"
                            } p-3 focus:outline-none resize-none transition-colors`}
                            placeholder={steps[currentStep].placeholder}
                            aria-invalid={
                              errors.detailedReview ? "true" : "false"
                            }
                            aria-describedby={
                              errors.detailedReview
                                ? "detailedReview-error"
                                : undefined
                            }
                          />
                          {errors.detailedReview && (
                            <p
                              id="detailedReview-error"
                              className="mt-1 text-sm text-red-500"
                            >
                              {errors.detailedReview}
                            </p>
                          )}
                        </div>
                      )}

                      {currentStep === 2 && (
                        <div className="w-full">
                          <ConsentRadio
                            value={userResponses.shareConsent}
                            onConsentChange={handleConsentChange}
                          />
                        </div>
                      )}
                    </div>

                    {errors.submit && (
                      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                        {errors.submit}
                      </div>
                    )}

                    <div className="flex justify-between md:justify-end gap-4 mt-auto">
                      {currentStep > 0 && (
                        <button type="button" onClick={handlePrevious}>
                          <MyButton type="secondarybutton" text="Previous" />
                        </button>
                      )}

                      {/* Submit/Next button */}
                      <button
                        type="submit"
                        className="primary-btn flex gap-2 justify-center items-center flex-nowrap white"
                        disabled={isSubmitting}
                      >
                        {currentStep === steps.length - 1 ? (
                          <>
                            {isSubmitting ? "Submitting..." : "Submit Review"}
                            {!isSubmitting && <PaperPlaneTilt size={20} />}
                          </>
                        ) : (
                          <>
                            Next
                            <ArrowUp size={20} className="rotate-90" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="relative w-full md:w-2/5 flex-col justify-between overflow-clip rounded-2xl p-4 md:p-8 font-heading tagline">
                    <BlurredCanvasBackground />
                    <div className="font-bold text-neutral-800 h-1/2">
                      Review For,
                    </div>
                    <div className="flex flex-col font-display heading-one text-neutral-800 justify-end h-1/2">
                      <div className="">Kiran Banstola</div>
                      <div>Product Designer</div>
                      <div>hi@kiranbanstola.com.np</div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
};

export default SubmitReview;
