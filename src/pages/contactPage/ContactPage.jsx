import { useNavigate } from "react-router-dom";
import { Fragment, useState, useEffect } from "react";
import { Listbox, Transition } from "@headlessui/react";
import { IconChevronDown, IconSend } from "@tabler/icons";
import Text from "../../components/textField/Text";
import Textarea from "../../components/textField/Textarea";
import Button from "../../components/ui/Button";

const contactSubject = [
  { name: "Just to Say Hi!" },
  { name: "Have a Project idea." },
  { name: "Want to ask for some Help." },
];

const ContactPage = () => {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(contactSubject[0]);
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);
  return (
    <div className="  my-[140px] ">
      <section className="grid row-auto sm:grid-cols-2 gap-10 lg:justify-between md:flex-row">
        <section>
          <span className="text-secondary-main label-1-low">Contact.</span>
          <p className="display-2">Feel Free to Contact</p>
          <span className=" text-center md:text-left  justify-start body-1-r text-neutral-700">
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
        </section>
        <section className="max-w-[520px] border-[1px] border-neutral-300 p-[24px] rounded-[8px] shadow-sm">
          <form action="" className="">
            <div className="grid grid-cols gap-[16px]">
              <Text
                header="Hi Kiran, I am  ..."
                inputType="text"
                placeHolder="Your Name"
              />

              <div className="flex flex-col gap-[8px]">
                <label className="text-neutral-700 text-[14px]">
                  I want to contact you for ...
                </label>
                <div className="">
                  <Listbox value={selected} onChange={setSelected}>
                    <div className="relative mt-1">
                      <Listbox.Button
                        className="
                      flex w-full 
                      items-center px-[16px] py-[14px] text-neutral-700 text-[14px]
                      border-[1.25px] border-solid  border-neutral-400 rounded-[6px]
                      placeholder:text-[14px] placeholder-neutral-500 
                      hover:border-solid hover:border-brand-dark hover:ring-0
                      focus:outline-none focus:border-brand-primary focus:ring-0
                      cursor-pointer bg-white text-left"
                      >
                        <span className="block truncate">{selected.name}</span>
                        <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                          <IconChevronDown
                            className="h-6 w-6 mr-[8px] text-neutral-500"
                            aria-hidden="true"
                          />
                        </span>
                      </Listbox.Button>
                      <Transition
                        as={Fragment}
                        leave="transition ease-in duration-100"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                      >
                        <Listbox.Options className="absolute mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
                          {contactSubject.map((person, personIdx) => (
                            <Listbox.Option
                              key={personIdx}
                              className={({ active }) =>
                                `relative cursor-pointer select-none py-2 pl-10 pr-4 ${
                                  active
                                    ? "bg-brand-light text-brand-primary"
                                    : "text-neutral-800"
                                }`
                              }
                              value={person}
                            >
                              {({ selected }) => (
                                <>
                                  <span
                                    className={`block truncate ${
                                      selected ? "font-medium" : "font-normal"
                                    }`}
                                  >
                                    {person.name}
                                  </span>
                                  {selected ? (
                                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-brand-light "></span>
                                  ) : null}
                                </>
                              )}
                            </Listbox.Option>
                          ))}
                        </Listbox.Options>
                      </Transition>
                    </div>
                  </Listbox>
                </div>
              </div>

              <Textarea
                header="I'd like to talk to you about ..."
                type="textarea"
                placeHolder="Description"
              />

              <Text
                header="You can response me thorugh ..."
                inputType="email"
                placeHolder="Your email"
              />

              <Textarea
                header="Anything Else ..."
                type="textarea"
                placeHolder="Anything you want to talk about?"
              />

              <div>
                <Button
                  type="primary"
                  icon={<IconSend />}
                  onClick={() => navigate("/")}
                >
                  Send Message
                </Button>
              </div>
            </div>
          </form>
        </section>
      </section>
    </div>
  );
};

export default ContactPage;
