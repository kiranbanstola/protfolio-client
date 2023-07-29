import PageView from "../../components/pageView/PageView";
import { useRef } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import emailjs from "@emailjs/browser";
import { IconCircleCheck } from "@tabler/icons-react";
import InputField from "../../components/textField/InputField";
import TextAreaField from "../../components/textField/TextAreaField";
import MyButton from "../../components/ui/MyButton";

const ContactPage = () => {
  const form = useRef();

  const sendEmail = (event) => {
    event.preventDefault();

    emailjs
      .sendForm(
        "service_5kgbs44",
        "contact_form",
        form.current,
        "Ac_nCqvMRN2Nep1QU"
      )
      .then((result) => {
        toast.success("Thank you for your message.", {
          icon: <IconCircleCheck color="#01A000" />,
        });
      });
  };

  return (
    <PageView>
      <section className="flex flex-col gap-[48px] ">
        <section className=" w-full flex flex-col md:flex-row justify-between">
          <div className="text-center md:text-left heading-one  text-neutral-800">
            Have a <br /> Cool Idea?
          </div>
          <span className=" text-center md:text-left  mt-[16px] body-one text-neutral-600">
            <span>
              To contact me, please send me a message through{" "}
              <a
                href="https://www.linkedin.com/in/kiranbanstola/"
                target="_blank"
                rel="noreferrer"
                className="text-neutral-800 underline"
              >
                LinkedIn
              </a>{" "}
              , or fill out the form below.
            </span>
          </span>
        </section>
        <section className=" w-full md:max-w-[920px]  border-[1px] border-neutral-300 p-[24px] rounded-[8px] shadow-sm">
          <form name="contactform" ref={form} onSubmit={sendEmail}>
            <div className="flex flex-col gap-[16px]">
              <InputField
                type="text"
                inputName="user_name"
                header="Your name"
                placeHolder="Enter your name"
              />
              <InputField
                type="email"
                InputField="from_email"
                header="You email address"
                placeHolder="eg. you@example.com"
              />

              <InputField
                type="text"
                inputName="about"
                header="I'd like to talk to you regarding..."
                placeHolder="eg. Interface Design"
              />

              <TextAreaField
                inputName="message"
                header="Your Message to me..."
                placeHolder="Write the message"
              />

              <button type="submit" className=" mt-[16px]">
                <MyButton type="primarybutton" className="w-full">
                  Send Email
                </MyButton>
                <ToastContainer
                  bodyClassName="text-neutral-600"
                  position="top-right"
                  autoClose={4000}
                  hideProgressBar={false}
                  closeOnClick
                  draggable
                  limit={1}
                  theme="light"
                />
              </button>
            </div>
          </form>
        </section>
      </section>
    </PageView>
  );
};

export default ContactPage;
