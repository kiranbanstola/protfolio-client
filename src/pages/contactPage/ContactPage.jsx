import PageView from "../../components/pageView/PageView";
import { useRef, useState } from "react"; // Import useState
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import emailjs from "@emailjs/browser";
import SectionTitle from "../../components/ui/SectionTitle";
import InputField from "../../components/textField/InputField";
import TextAreaField from "../../components/textField/TextAreaField";
import { ChatsCircle, CheckCircle } from "@phosphor-icons/react";
import SEOComponent from "../../components/seo/SEOComponent";

const ContactPage = () => {
  const form = useRef();
  const [loading, setLoading] = useState(false); // Add loading state

  const sendEmail = (event) => {
    event.preventDefault();
    setLoading(true); // Set loading to true when sending email

    emailjs
      .sendForm(
        "service_10icrls",
        "contact_form",
        form.current,
        "o_o3vQRY-Rximf10R"
      )
      .then((result) => {
        toast.success("Thank you for your message.", {
          icon: <CheckCircle size={24} weight="bold" color="#01A000" />,
        });
        form.current.reset(); // Reset form fields
        setLoading(false); // Set loading back to false
      });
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
            content: "Contact - Kiran Banstola",
          },
          {
            name: "twitter:title",
            content: "Contact - Kiran Banstola",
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

      <form name="contactform" ref={form} onSubmit={sendEmail}>
        <section className="flex  flex-col  gap-[32px]">
          <InputField
            header="What's your Name?"
            type="text"
            inputName="name"
            placeHolder="John Doe *"
          />
          <InputField
            header="What's your email?"
            type="email"
            InputField="email"
            placeHolder="john@doe.com*"
          />

          <InputField
            header="What services are you looking for?"
            type="text"
            inputName="service"
            placeHolder="Interface Design, Resdesign my ... *"
          />
          <TextAreaField
            header="Your message"
            type="text"
            inputName="message"
            placeHolder="Hello, can you help me with ... *"
          />
        </section>
        <button type="submit" className=" mt-[16px]" disabled={loading}>
          {loading ? (
            <span className=" h-[120px] w-[120px] flex flex-col justify-center items-center gap-[8px] bg-primary-main text-accent-main hover:bg-accent-main hover:text-primary-main rounded-full ">
              <svg
                aria-hidden="true"
                role="status"
                class="w-6 h-6 animate-spin"
                viewBox="0 0 100 101"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                  fill="#0C0F0D"
                />

                <path
                  d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                  fill="#14CF93"
                />
              </svg>

              <span className="button-text ">Sending</span>
            </span> // Render loading state
          ) : (
            <span className=" h-[120px] w-[120px] flex flex-col justify-center items-center gap-[8px] bg-primary-main text-accent-main hover:bg-accent-main hover:text-primary-main rounded-full ">
              <ChatsCircle size={24} weight="bold" />
              <span className="button-text ">Send Mail</span>
            </span>
          )}
          <ToastContainer
            bodyClassName="text-content-primary"
            position="top-right"
            autoClose={4000}
            hideProgressBar={false}
            closeOnClick
            draggable
            limit={1}
            theme="light"
          />
        </button>
      </form>
    </PageView>
  );
};

export default ContactPage;
