import React, { useRef, useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import { PaperPlaneTilt } from "@phosphor-icons/react";
import MyButton from "../../components/ui/MyButton";
import BlurredCanvasBackground from "../homePage/section/BlurredCanvasBackground";
// import TimeBasedGreeting from "../../components/LocationBasedGreeting";

const ContactSection = () => {
  const textareaRef = useRef();
  const nameInputRef = useRef();
  const emailInputRef = useRef();
  const submitButtonRef = useRef();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    textareaRef.current.focus();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Tab") {
      e.preventDefault();

      if (document.activeElement === textareaRef.current) {
        nameInputRef.current.focus();
      } else if (document.activeElement === nameInputRef.current) {
        emailInputRef.current.focus();
      } else if (document.activeElement === emailInputRef.current) {
        submitButtonRef.current.focus();
      } else if (document.activeElement === submitButtonRef.current) {
        textareaRef.current.focus();
      }
    }
  };

  const sendEmail = (e) => {
    e.preventDefault();
    console.log(formData); // Verify budget is correctly set

    // Ensure form data is correctly sent
    const templateParams = {
      ...formData,
    };

    emailjs
      .send(
        "service_3w7tryf",
        "contact_form",
        templateParams,
        "3pN4pPtE-4sH-iei9"
      )
      .then(
        () => {
          console.log("SUCCESS!");
          setSubmitted(true);
        },
        (error) => {
          console.log("FAILED...", error.text);
        }
      );
  };

  return (
    <div
      className="flex flex-col w-full justify-center items-center"
      onKeyDown={handleKeyDown}
    >
      <div className="bg-white backdrop-blur-3xl rounded-[32px] shadow-lg w-full max-w-[1160px] p-6">
        {submitted ? (
          <div className="text-center p-6">
            <h2 className="text-xl font-semibold">
              Thank you for reaching out!
            </h2>
            <p className="text-gray-600">We will get back to you soon.</p>
          </div>
        ) : (
          <form
            onSubmit={sendEmail}
            className="flex flex-col-reverse md:flex-row gap-8 "
          >
            <div className="space-y-10 flex flex-col w-full md:w-3/5">
              <div className="flex flex-col gap-2 font-heading tagline">
                {/* Message */}
                <textarea
                  ref={textareaRef}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className="w-full bg-inherit rounded-lg focus:outline-none resize-none"
                  placeholder="your message here..."
                />

                <hr className="border-2 border-neutral-300" />
                <div className="gap-2">
                  <div>
                    <span className="font-bold text-neutral-800">Regards,</span>
                    {/* Name */}
                    <input
                      ref={nameInputRef}
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="text-nowrap bg-transparent focus:outline-none w-full text-neutral-950 "
                      placeholder="your name..."
                    />
                  </div>

                  {/* Email */}
                  <input
                    ref={emailInputRef}
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full text-nowrap bg-transparent focus:outline-none text-neutral-950 "
                    placeholder="contact email"
                    tabIndex="0"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div
                type="submit"
                ref={submitButtonRef}
                tabIndex="0"
                className=" flex flex-col"
              >
                <MyButton
                  text="Send"
                  type="primarybutton"
                  icon={<PaperPlaneTilt size={24} />}
                />
              </div>
            </div>

            <div className="relative w-full md:w-2/5  flex-col justify-between overflow-clip rounded-2xl p-4 md:p-8 font-heading tagline">
              <BlurredCanvasBackground />
              <div className="font-bold text-neutral-800 h-1/2">To,</div>
              <div className=" flex flex-col font-display heading-one text-neutral-800 justify-end h-1/2">
                <div className="">Kiran Banstola</div>
                <div>Product Designer</div>
                <div>hi@kiranbanstola.com</div>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default ContactSection;
