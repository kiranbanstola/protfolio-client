import PageView from "../../components/pageView/PageView";
import { useRef } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import emailjs from "@emailjs/browser";
import { IconCircleCheck } from "@tabler/icons-react";
// import InputField from "../../components/textField/InputField";
// import TextAreaField from "../../components/textField/TextAreaField";
import MyButton from "../../components/ui/MyButton";
import SectionTitle from "../../components/ui/SectionTitle";
import InputFieldv2 from "../../components/textField/InputFieldv2";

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
      <SectionTitle
        title="Have a Cool Idea?"
        description="To contact me, you can fill up the form and send or send me a message through "
        link="https://www.linkedin.com/in/kiranbanstola/"
        text="LinkedIn."
      />

      <section className=" w-full   border-[1px] border-neutral-300 p-[24px] rounded-[24px] shadow-sm">
        <form name="contactform" ref={form} onSubmit={sendEmail}>
          {/* old <Div></Div> */}
          {/* <div className="flex flex-col gap-[16px]">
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
          </div> */}
          {/* New Div */}
          <span className="flex  flex-col  gap-[16px]">
            <span className="flex  items-center gap-[16px]">
              <div className="body-one whitespace-nowrap">Hi Kiran, I am</div>
              <InputFieldv2
                type="text"
                inputName="user_name"
                placeHolder="Your name"
              />
            </span>
            <span className="flex items-center gap-[16px]">
              <div className="body-one whitespace-nowrap">
                and I'd like to talk to you regarding
              </div>

              <InputFieldv2
                type="text"
                inputName="about"
                placeHolder="UI Design"
              />
            </span>
            <span className="flex items-center gap-[16px]">
              <div className="body-one whitespace-nowrap">
                You can reach me at
              </div>

              <InputFieldv2
                type="email"
                InputField="from_email"
                placeHolder="name@example.com"
              />
            </span>
          </span>
          <div>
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
    </PageView>
  );
};

export default ContactPage;
