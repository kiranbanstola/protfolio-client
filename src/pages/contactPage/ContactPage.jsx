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
      <section className="flex flex-col md:flex-row gap-[24px]  my-[140px]">
        <section className=" w-full flex flex-col gap-[24px]">
          <span className="text-brand-main caption-one">Contact.</span>
          <div className="heading-one text-neutral-800">
            Have a Cool idea in Mind?
          </div>
          <span className=" flex flex-col text-center md:text-left  justify-start body-one text-neutral-600 gap-[48px]">
            <div>
              I'm always happy to hear about exciting opportunities, join in
              interesting conversations, and build valuable connections. Let's
              connect!
            </div>
            <div>
              If you don't want to fill up this form, simply send me an{" "}
              <a
                href="mailto:banstolakiran11@gmail.com"
                target="_blank"
                rel="noreferrer"
                className="underline text-brand-main"
              >
                {" "}
                email.
              </a>
            </div>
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

              <div className="mt-[16px]">
                <button type="submit">
                  <MyButton type="primarybutton">Send Email</MyButton>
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
            </div>
          </form>
        </section>
      </section>
    </PageView>
  );
};

export default ContactPage;
