// PasswordEntry.jsx
import React, { useEffect, useState } from "react";
import client from "../../client";
import { useParams } from "react-router-dom";
import { ArrowRight } from "@phosphor-icons/react";

const PasswordEntry = ({ onUnlock }) => {
  const [casestudyDetails, setCasestudyDetails] = useState(null);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { slug } = useParams();

  useEffect(() => {
    client
      .fetch(
        `*[slug.current == $slug]{
            project{
                title,
            },
        slug,
        isNDA,
        password,
        }`,
        { slug }
      )
      .then((data) => {
        console.log(data);
        setCasestudyDetails(data[0]);
      })
      .catch(console.error);
  }, [slug]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password === casestudyDetails?.password) {
      onUnlock();
    } else {
      setError("Incorrect password. Please content for further information");
    }
  };

  return (
    <section className=" w-full py-[80px] flex flex-col gap-[32px] justify-center items-center shadow-[0px_-180px_0px_0px_rgba(255,255,255,.80)] ">
      <span className=" w-full text-center heading-one text-charcoal_grey-900">
        Continue Reading Casestudy
      </span>
      <div>
        <form
          onSubmit={handleSubmit}
          className="max-w-[480px]  flex flex-row border-[2px] rounded-full p-2 bg-base-white  hover:border-charcoal_grey-300 focus-within:bg-charcoal_grey-25  focus-within:border-charcoal_grey-600 transition ease-in-out duration-[600ms]"
        >
          <input
            className="px-6 py-4 rounded-full body-one w-full focus:outline-none bg-transparent "
            placeholder="Password to Unlock"
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
          />
          <button
            type="submit"
            className="bg-mint_green-400 text-charcoal_grey-900 rounded-full flex items-center justify-center p-4"
          >
            <ArrowRight size={32}></ArrowRight>
          </button>
        </form>
      </div>
      {error && <p className="text-red-500">{error}</p>}
    </section>
  );
};

export default PasswordEntry;
