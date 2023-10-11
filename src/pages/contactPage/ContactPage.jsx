import PageView from "../../components/pageView/PageView";
import { useRef } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import emailjs from "@emailjs/browser";
import { IconCircleCheck } from "@tabler/icons-react";
import SectionTitle from "../../components/ui/SectionTitle";
import InputField from "../../components/textField/InputField";
import TextAreaField from "../../components/textField/TextAreaField";
import { ChatsCircle } from "@phosphor-icons/react";

const ContactPage = () => {
  const form = useRef();

  const sendEmail = (event) => {
    event.preventDefault();

    emailjs
      .sendForm(
        "service_3w7tryf",
        "contact_form",
        form.current,
        "o_o3vQRY-Rximf10R"
      )
      .then((result) => {
        toast.success("Thank you for your message.", {
          icon: <IconCircleCheck color="#01A000" />,
        });
      });
  };

  return (
    <PageView>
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
        <button type="submit" className=" mt-[16px]">
          <span className=" h-[120px] w-[120px] flex flex-col justify-center items-center gap-[8px] bg-primary-main text-accent-main hover:bg-accent-main hover:text-primary-main rounded-full ">
            <ChatsCircle size={24} weight="bold" />
            <span className="button-text ">Send Mail</span>
          </span>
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
