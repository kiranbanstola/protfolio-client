import React, { useRef, useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import {
  At,
  PaperPlaneTilt,
  CaretDown,
  CaretUp,
  CurrencyDollar,
} from "@phosphor-icons/react";
import MyButton from "../../components/ui/MyButton";
import TimeBasedGreeting from "../../components/LocationBasedGreeting";

const ContactSection = () => {
  const textareaRef = useRef();
  const nameInputRef = useRef();
  const budgetButtonRef = useRef();
  const emailInputRef = useRef();
  const submitButtonRef = useRef();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    budget: "", // Ensure budget is initialized as an empty string
  });
  const [submitted, setSubmitted] = useState(false);
  const [isBudgetDropdownOpen, setIsBudgetDropdownOpen] = useState(false);

  const budgetOptions = [
    "USD $1,000-$5,000",
    "USD $5,000-$10,000",
    "USD $10,000+",
  ];

  useEffect(() => {
    textareaRef.current.focus();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBudgetSelect = (budget) => {
    setFormData((prev) => ({ ...prev, budget }));
    setIsBudgetDropdownOpen(false);
    emailInputRef.current.focus();
  };

  const toggleBudgetDropdown = () => {
    setIsBudgetDropdownOpen((prevState) => !prevState);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Tab") {
      if (document.activeElement === textareaRef.current) {
        e.preventDefault();
        nameInputRef.current.focus();
      } else if (document.activeElement === nameInputRef.current) {
        e.preventDefault();
        budgetButtonRef.current.focus();
      } else if (document.activeElement === budgetButtonRef.current) {
        e.preventDefault();
        emailInputRef.current.focus();
      } else if (document.activeElement === emailInputRef.current) {
        e.preventDefault();
        submitButtonRef.current.focus();
      } else if (document.activeElement === submitButtonRef.current) {
        e.preventDefault();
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
      <div className="bg-white/80 backdrop-blur-3xl rounded-[32px] shadow-lg w-full max-w-4xl p-6">
        {submitted ? (
          <div className="text-center p-6">
            <h2 className="text-xl font-semibold">
              Thank you for reaching out!
            </h2>
            <p className="text-gray-600">We will get back to you soon.</p>
          </div>
        ) : (
          <form onSubmit={sendEmail} className="space-y-4">
            {/* Greeting and Name input */}
            <div className="flex items-center gap-2 ">
              <TimeBasedGreeting />
              <span className="flex w-full ">
                {" "}
                <input
                  ref={nameInputRef}
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className=" font-serif heading-two text-nowrap bg-transparent focus:outline-none w-full group "
                  placeholder="Your Name"
                />
              </span>
            </div>
            {/* Message */}
            <div className="relative w-full">
              <textarea
                ref={textareaRef}
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full bg-inherit rounded-lg focus:outline-none resize-none tagline font-serif"
                placeholder="Type your message here..."
              />
            </div>
            {/* Budget and Email */}
            <div className="flex md:flex-row flex-col gap-4 items-center">
              {/* Budget input fields */}
              <div className="relative w-fit">
                <div
                  ref={budgetButtonRef}
                  tabIndex="0"
                  className="flex justify-between items-center w-full md:w-64 px-3 py-3 border  border-neutral-400 rounded-2xl group-hover:border-neutral-400 focus-within:border-neutral-600"
                  onClick={toggleBudgetDropdown}
                >
                  <span className="text-neutral-500 flex items-center">
                    <CurrencyDollar
                      size={24}
                      className="text-neutral-600 mr-2"
                    />
                    {formData.budget || "Budget"}
                  </span>
                  {isBudgetDropdownOpen ? (
                    <CaretUp size={20} className="text-neutral-600" />
                  ) : (
                    <CaretDown size={20} className="text-neutral-600" />
                  )}
                </div>

                {/* Dropdown that opens upward */}
                {isBudgetDropdownOpen && (
                  <div className="absolute bottom-full mb-1 w-64 border border-neutral-200 bg-white rounded-lg shadow-lg z-10">
                    {budgetOptions.map((option, index) => (
                      <div
                        key={index}
                        className="px-4 py-2 hover:bg-neutral-100 cursor-pointer first:rounded-t-lg last:rounded-b-lg"
                        onClick={() => handleBudgetSelect(option)}
                        tabIndex="0"
                      >
                        {option}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Email input fields */}
              <div className="flex items-center w-full px-3 py-3 border  border-neutral-400 rounded-2xl group-hover:border-neutral-400 focus-within:border-blue-600 focus-within:border-2">
                <At size={24} className="text-neutral-600" />
                <input
                  ref={emailInputRef}
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="ml-2 bg-transparent focus:outline-none"
                  placeholder="Email"
                  tabIndex="0"
                />
              </div>

              <span
                type="submit"
                ref={submitButtonRef}
                tabIndex="0"
                className="focus-within:rounded-full focus-within:border-blue-600 focus-within:border-2"
              >
                <MyButton
                  type="primarybutton"
                  icon={<PaperPlaneTilt size={24} />}
                />
              </span>
            </div>
          </form>
        )}
      </div>

      {/* Optional: Add a footer with instructions */}
      <div className="border-t border-neutral-200 p-4 bg-neutral-300 w-[80%] max-w-2xl rounded-b-3xl">
        <div className="text-xs text-gray-800">
          Press{" "}
          <kbd className="mx-0.5 px-2 py-0.5  bg-neutral-400 rounded">
            Shift
          </kbd>{" "}
          +
          <kbd className=" mx-0.5 px-2 py-0.5 bg-neutral-400 rounded">
            Enter
          </kbd>{" "}
          for new line, Press{" "}
          <kbd className="mx-0.5 px-2 py-0.5  bg-neutral-400 rounded">Tab</kbd>{" "}
          to change the focus,{" "}
          <kbd className="mx-0.5 px-2 py-0.5  bg-neutral-400 rounded">Esc</kbd>{" "}
          to cancel
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
