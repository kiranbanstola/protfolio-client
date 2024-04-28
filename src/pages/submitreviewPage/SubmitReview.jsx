import React, { useRef, useState } from "react";
import PageView from "../../components/pageView/PageView";
import SectionTitle from "../../components/ui/SectionTitle";
import SEOComponent from "../../components/seo/SEOComponent";
import emailjs from "@emailjs/browser";
import Usertail from "../../assets/svg/imessage/User.svg";
import Bottail from "../../assets/svg/imessage/Bot.svg";
import profileimage from "../../assets/image/about/image.png";
import { ArrowUp } from "@phosphor-icons/react";

const SubmitReview = () => {
  const form = useRef();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "Kiran",
      text: "Hi there! Thank you for taking the time to leave a review. Your feedback is valuable to me, and it will help me improve my services.",
    },
    {
      sender: "Kiran",
      text: "Click on 'Proceed' Button to Start. ",
    },
  ]);
  const [newMessage, setNewMessage] = useState("");
  const [botIndex, setBotIndex] = useState(0);
  const [userResponses, setUserResponses] = useState({
    clientDetail: "",
    rating: "",
    detailedReview: "",
    additionalFeedback: "",
    shareConsent: "",
  });
  const botMessages = [
    [
      "Could you please provide your Name and Role and the Project or Company name we worked together on?",
      "eg. John Doe, Founder of Acme Inc",
    ],
    [
      "I'd appreciate if you could provide a detailed review of our collaboration. ",
      "Please share your thoughts on the quality of my work, communication, professionalism, and any other relevant aspects",
    ],
    [
      "On a scale of 1 to 5, how would you rate your overall experience working with me?",
    ],
    [
      "Is there anything else you'd like to add or any specific areas where I could improve?",
    ],
    [
      "With your permission, I would like to share your review (along with your name and role) on my website or portfolio to showcase my work. Would you be comfortable with that?",
    ],
    [
      "Thank you so much for taking the time to provide your valuable feedback. Your review will help me grow as a professional and deliver better services in the future.",
      "If you have any additional thoughts or feedback, please feel free to reach out to me.",
    ],
  ];

  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (newMessage.trim()) {
      setMessages((prevMessages) => [
        ...prevMessages,
        { sender: "person", text: newMessage },
      ]);

      let updatedResponses = { ...userResponses };

      switch (botIndex) {
        case 0:
          // No user input needed for the greeting
          break;
        case 1:
          updatedResponses.clientDetail = newMessage;
          break;
        case 2:
          updatedResponses.detailedReview = newMessage;
          break;
        case 3:
          updatedResponses.rating = newMessage;
          break;
        case 4:
          updatedResponses.additionalFeedback = newMessage;
          break;
        case 5:
          updatedResponses.shareConsent = newMessage;
          break;
        default:
          break;
      }

      setUserResponses(updatedResponses);

      const botMessageSequence = botMessages[botIndex];

      if (botMessageSequence) {
        for (let msgText of botMessageSequence) {
          await delay(1000); // Simulate typing effect
          setMessages((prevMessages) => [
            ...prevMessages,
            { sender: "Kiran", text: msgText },
          ]);
        }

        setBotIndex((prevIndex) => prevIndex + 1);
        setNewMessage("");
      }
    }

    if (botIndex === 5) {
      try {
        await emailjs.sendForm(
          "service_10icrls",
          "submit_review",
          form.current,
          "o_o3vQRY-Rximf10R",
          userResponses
        );

        setIsSubmitted(true);
      } catch (error) {
        console.error("Email sending error:", error);
      }

      return;
    }
  };

  const restartConversation = () => {
    setMessages([
      {
        sender: "Kiran",
        text: "Hi there! Thank you for taking the time to leave a review. Your feedback is valuable to me, and it will help me improve my services.",
      },
      {
        sender: "Kiran",
        text: "Click on 'Proceed' Button to Start. ",
      },
    ]);
    setBotIndex(0);
    setUserResponses({
      clientDetail: "",
      detailedReview: "",
      rating: "",
      additionalFeedback: "",
      shareConsent: "",
    });
    setNewMessage("");
    setIsSubmitted(false);
  };
  const handleProceedClick = () => {
    setBotIndex(1);

    const botMessageSequence = botMessages[0]; // Assuming the first sequence is at index 0
    setMessages((prevMessages) => [
      ...prevMessages,
      { sender: "Kiran", text: botMessageSequence[0] },
      { sender: "Kiran", text: botMessageSequence[1] },
    ]);
  };

  return (
    <PageView>
      <SEOComponent
        title="Submit Review - Kiran Banstola"
        description="To contact me, you can fill up the form and send or send me a message through LinkedIn."
        meta={[
          // Extra
          {
            name: "twitter:domain",
            content: "kiranbanstola.com",
          },
          {
            name: "og:type",
            content: "website",
          },
          {
            name: "twitter:card",
            content: "summary_large_image",
          },
          {
            name: "twitter:site",
            content: "@kiranbanstola",
          },

          // URL
          {
            name: "og:url",
            content: "https://www.kiranbanstola.com/contact",
          },
          {
            name: "twitter:url",
            content: "https://www.kiranbanstola.com/contact",
          },
          // Title
          {
            name: "og:title",
            content: "Contact - bot Banstola",
          },
          {
            name: "twitter:title",
            content: "Contact - bot Banstola",
          },
          // Description
          {
            name: "og:description",
            content:
              "To contact me, you can fill up the form and send or send me a message through LinkedIn",
          },
          {
            name: "twitter:description",
            content:
              "To contact me, you can fill up the form and send or send me a message through LinkedIn",
          },

          // Image
          {
            name: "og:image",
            content:
              "https://www.kiranbanstola.com/static/media/ogimage.2be8aba10864bee4f744.png",
          },
          {
            name: "twitter:image",
            content:
              "https://www.kiranbanstola.com/static/media/ogimage.2be8aba10864bee4f744.png",
          },
        ]}
        key="contact, get in touch, reach out, message, email, phone, social media, contact form, contact info, contact details, connect, availability, hire me, work together, collaboration, freelance inquiries, project inquiries, consulting, questions, support, location, address, ui/ux designer contact, product designer contact, web designer contact, app designer contact, kathmandu designer contact, nepal designer contact, pokhara designer contact, hire ui/ux designer, hire product designer, work with freelance designer, collaborate with designer, kiran, banstola, banstolakiran11@gmail.com, phone number, message box, send message, submit, privacy policy"
      />
      <SectionTitle
        title="Submit Review"
        description="Fill out the form to submit the review for me regarding the work we have done. "
      />
      <section className="bg-charcoal_grey-100 flex flex-col rounded-[48px] p-[32px] h-[840px]  ">
        <div className="flex flex-col h-full p-[16px] justify-end overflow-y-scroll ">
          {messages.map((msg, index) => (
            <div key={index}>
              <div
                className={`message flex  ${
                  msg.sender === "Kiran"
                    ? "yours justify-start"
                    : "mine justify-end"
                } mb-2`}
              >
                <div
                  className={`rounded-[30px] py-[10px] px-[16px] relative ${
                    msg.sender === "Kiran"
                      ? "bg-mint_green-400 transition-all duration-300 ease-in-out ml-[48px] mb-[48px] max-w-[480px]"
                      : msg.sender === "loading"
                      ? "bg-gray-300 animate-pulse"
                      : "bg-charcoal_grey-300 text-charcoal_grey-900"
                  }`}
                >
                  {msg.sender === "person" && (
                    <>
                      <div className="body-one absolute -top-[32px]  right-[24px] text-charcoal_grey-600">
                        You
                      </div>
                      <img
                        src={Usertail}
                        alt=""
                        className="h-[24px] absolute right-[-8px] bottom-0"
                      />
                    </>
                  )}
                  {msg.sender === "Kiran" && (
                    <>
                      <div className="body-one absolute -top-[32px] left-[24px] text-charcoal_grey-600">
                        Kiran
                      </div>
                      <img
                        src={profileimage}
                        alt=""
                        className="h-[48px] w-[48px] rounded-full absolute -left-[56px] bottom-0"
                      />
                      <img
                        src={Bottail}
                        alt=""
                        className="h-[24px] absolute left-[-8px] bottom-0"
                      />
                    </>
                  )}
                  <span className="body-one">{msg.text}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <section className="flex flex-row gap-[32px]">
          <form
            onSubmit={handleSubmit}
            className="w-full flex border-[2px] rounded-full p-2 bg-base-white  hover:border-charcoal_grey-300 focus-within:border-charcoal_grey-600 transition ease-in-out duration-[600ms]"
            name="reviewform"
            ref={form}
          >
            <div></div>
            <input
              type="hidden"
              name="clientDetail"
              value={userResponses.clientDetail}
            />

            <input
              type="hidden"
              name="detailedReview"
              value={userResponses.detailedReview}
            />
            <input type="hidden" name="rating" value={userResponses.rating} />
            <input
              type="hidden"
              name="additionalFeedback"
              value={userResponses.additionalFeedback}
            />
            <input
              type="hidden"
              name="shareConsent"
              value={userResponses.shareConsent}
            />

            {!isSubmitted && botIndex > 0 && botIndex <= 5 && (
              <input
                type="text"
                name={
                  botIndex === 1
                    ? "clientDetails"
                    : botIndex === 2
                    ? "detailedReview"
                    : botIndex === 3
                    ? "rating"
                    : botIndex === 4
                    ? "additionalFeedback"
                    : "shareConsent"
                }
                placeholder={
                  botIndex === 1
                    ? "Enter your Name, Role, Project/Company"
                    : botIndex === 2
                    ? "Provide a detailed review..."
                    : botIndex === 3
                    ? "Rate your experience (1-5)"
                    : botIndex === 4
                    ? "Any additional feedback?"
                    : "Are you comfortable with sharing the review?"
                }
                className="w-full ml-4 focus:outline-none body-one"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
              />
            )}

            {!isSubmitted && botIndex === 0 ? (
              <button
                type="submit"
                className="bg-mint_green-400 text-charcoal_grey-900 rounded-full p-2 w-full"
                onClick={handleProceedClick} // Add this line
              >
                Proceed
              </button>
            ) : botIndex >= 1 && botIndex <= 5 ? (
              <button
                type="submit"
                className="bg-mint_green-400 text-charcoal_grey-900 rounded-full p-2"
              >
                <ArrowUp size={24}></ArrowUp>
              </button>
            ) : (
              <button
                type="button"
                onClick={restartConversation}
                className="bg-mint_green-400 text-charcoal_grey-900 rounded-full p-2 w-full"
              >
                Leave Another Review
              </button>
            )}
          </form>
        </section>
      </section>
    </PageView>
  );
};

export default SubmitReview;
