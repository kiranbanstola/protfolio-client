import { useRef, useState } from "react";
import PageView from "../../components/pageView/PageView";
import {
  ArrowUp,
  FigmaLogo,
  LinkedinLogo,
  ReadCvLogo,
} from "@phosphor-icons/react";
import SectionTitle from "../../components/ui/SectionTitle";
import Usertail from "../../assets/svg/imessage/User.svg";
import Bottail from "../../assets/svg/imessage/Bot.svg";
import profileimage from "../../assets/image/about/image.png";
import emailjs from "@emailjs/browser";
import SEOComponent from "../../components/seo/SEOComponent";

const ContactPage = () => {
  const form = useRef();
  // const [loading, setLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "Kiran",
      text: "So what do you want to talk about?",
    },
  ]);
  const [newMessage, setNewMessage] = useState("");
  const [botIndex, setBotIndex] = useState(0);
  const [userResponses, setUserResponses] = useState({
    name: "",
    email: "",
    otherMessage: "",
    message: "",
  });

  const botMessages = [
    ["ahhh, I see.", "So what can I call you? I mean your name"],
    ["Nice to meet you!", "What's your email?"],
    ["Thanks!", "Anything else you want to tell me?"],
    [
      "ok, got it",
      "I will hit you back as soon as I can. Talk soon.",
      "Thank you! Your submission has been received.",
    ],
  ];

  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const handleSubmit = async (e) => {
    e.preventDefault();
    // setLoading(true);

    if (newMessage.trim()) {
      setMessages((prevMessages) => [
        ...prevMessages,
        { sender: "person", text: newMessage },
      ]);

      let updatedResponses = { ...userResponses };

      switch (botIndex) {
        case 0:
          updatedResponses.message = newMessage;
          break;
        case 1:
          updatedResponses.name = newMessage;
          break;
        case 2:
          updatedResponses.email = newMessage;
          break;
        case 3:
          updatedResponses.otherMessage = newMessage;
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

    if (botIndex === 3) {
      try {
        await emailjs.sendForm(
          "service_10icrls",
          "contact_form",
          form.current,
          "o_o3vQRY-Rximf10R",
          userResponses
        );

        setIsSubmitted(true);
      } catch (error) {
        console.error("Email sending error:", error);
      }

      // setLoading(false);
      return;
    }

    // setLoading(false);
  };

  const restartConversation = () => {
    setMessages([
      {
        sender: "Kiran",
        text: "So what do you want to talk about?",
      },
    ]);
    setBotIndex(0);
    setUserResponses({
      name: "",
      email: "",
      otherMessage: "",
      message: "",
    });
    setNewMessage("");
    setIsSubmitted(false);
  };

  return (
    <PageView>
      <SEOComponent
        title="Contact - Kiran Banstola"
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
        title="Have a Cool Idea?"
        description="To contact me, you can fill up the form and send or send me a message through "
        link="https://www.linkedin.com/in/kiranbanstola/"
        text="LinkedIn."
      />
      <section className="bg-charcoal_grey-100 flex flex-col rounded-[48px] p-[32px] h-[620px] justify-end">
        <div className="flex flex-col h-full p-[16px] overflow-hidden justify-end">
          {messages.map((msg, index) => (
            <div key={index}>
              <div
                className={`message flex ${
                  msg.sender === "Kiran"
                    ? "yours justify-start"
                    : "mine justify-end"
                } mb-2`}
              >
                <div
                  className={`rounded-[30px] py-[10px] px-[16px] relative ${
                    msg.sender === "Kiran"
                      ? "bg-mint_green-400 transition-all duration-300 ease-in-out ml-[48px] mb-[48px]"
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
          <div className=" hidden md:flex">
            <div className="iconhover">
              <a href="https://www.linkedin.com/in/kiranbanstola/">
                <LinkedinLogo size={32} weight="fill" />
              </a>
            </div>
            <div className="iconhover">
              <a href="https://www.figma.com/@kiranbanstola">
                <FigmaLogo size={32} weight="fill" />
              </a>
            </div>
            <div className="iconhover">
              <a href="https://drive.google.com/file/d/1tQSOC2EpEo3VrcdCEvt25tSOK_O6iG5E/view?usp=sharing">
                <ReadCvLogo size={32} weight="fill" />
              </a>
            </div>
          </div>
          <form
            onSubmit={handleSubmit}
            className="w-full flex border-[2px] rounded-full p-2 bg-base-white  hover:border-charcoal_grey-300 focus-within:border-charcoal_grey-600 transition ease-in-out duration-[600ms]"
            name="contactform"
            ref={form}
          >
            {!isSubmitted && botIndex < 4 && (
              <input
                type="text"
                name={
                  botIndex === 0
                    ? "message"
                    : botIndex === 1
                    ? "name"
                    : botIndex === 2
                    ? "email"
                    : "otherMessage"
                }
                placeholder={
                  botIndex === 0
                    ? "Enter your message..."
                    : botIndex === 1
                    ? "Enter your Name"
                    : botIndex === 2
                    ? "Enter your Email"
                    : "Any other message you want to tell..."
                }
                className=" w-full ml-4  focus:outline-none  body-one "
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
              />
            )}
            <input type="hidden" name="message" value={userResponses.message} />
            <input type="hidden" name="name" value={userResponses.name} />
            <input type="hidden" name="email" value={userResponses.email} />
            <input
              type="hidden"
              name="otherMessage"
              value={userResponses.otherMessage}
            />
            {!isSubmitted && botIndex < 4 ? (
              <button
                type="submit"
                className="bg-mint_green-400 text-charcoal_grey-900 rounded-full p-2 "
              >
                <ArrowUp size={24}></ArrowUp>
              </button>
            ) : (
              <button
                type="button"
                onClick={restartConversation}
                className="bg-mint_green-400 text-charcoal_grey-900 rounded-full p-2 w-full"
              >
                Send Another Message
              </button>
            )}
          </form>
        </section>
      </section>
    </PageView>
  );
};

export default ContactPage;
