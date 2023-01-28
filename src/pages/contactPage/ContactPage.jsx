import PageView from "../../components/pageView/PageView";
import { useEffect, useRef } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import emailjs from "@emailjs/browser";
import { IconSend, IconCircleCheck } from "@tabler/icons";
import Text from "../../components/textField/Text";
import Textarea from "../../components/textField/Textarea";
import Button from "../../components/ui/Button";
import illustrationimage from "../../assets/image/contact/illustrationimage.png";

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

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);
  return (
    <PageView>
      <section className="grid row-auto md:grid-cols-2 gap-10 lg:justify-between md:flex-row my-[140px]">
        <section className=" flex flex-col gap-[32px]">
          <span>
            <span className="text-brand-main label-1-low">Contact.</span>
            <p className="display-2 text-neutral-800">
              Have a Cool idea in Mind?
            </p>
            <span className=" text-center md:text-left  justify-start body-1-r text-neutral-600">
              <p>
                I'm always happy to hear about exciting opportunities, join in
                interesting conversations, and build valuable connections. Let's
                connect! Alternatively, you can email me at
              </p>
              <p
                onClick={() =>
                  (window.location = "mailto:work@kiranbanstola.com")
                }
                className="cursor-pointer text-secondary-main"
              >
                <u>work@kiranbanstola.com</u>
              </p>
            </span>
          </span>
          <span>
            <img src={illustrationimage} alt="" className="aspect-[2/1]" />
          </span>
        </section>
        <section className=" w-full md:max-w-[520px]  border-[1px] border-neutral-300 p-[24px] rounded-[8px] shadow-sm">
          <form name="contactform" ref={form} onSubmit={sendEmail}>
            <div className="flex flex-col gap-[16px]">
              <Text
                inputName="user_name"
                header="Hi Kiran, I am..."
                inputType="text"
                placeHolder="Your Name"
              />

              <Text
                inputName="about"
                header="I'd like to talk to you regarding..."
                inputType="textarea"
                placeHolder="Subject"
              />

              <Textarea
                inputName="message"
                header="My Message is..."
                placeHolder="Your Message"
              />

              <Text
                inputName="from_email"
                header="You can response me through..."
                inputType="email"
                placeHolder="Your Email"
              />

              <div className="mt-[16px]">
                <button type="submit">
                  <Button type="primarybutton" icon={<IconSend stroke={1.5} />}>
                    Send Email
                  </Button>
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
