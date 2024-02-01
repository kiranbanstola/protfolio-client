// PasswordEntry.jsx
import React, { useEffect, useState } from "react";
import client from "../../client";
import { useParams } from "react-router-dom";
import InputField from "../textField/InputField";
import MyButton from "./MyButton";

const PasswordEntry = ({ onUnlock }) => {
  const [casestudyDetails, setCasestudyDetails] = useState(null);
  const [password, setPassword] = useState("");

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
      alert("Incorrect password. Please try again.");
    }
  };

  return (
    <section className="flex flex-col gap-[80px] mt-[32px] pt-[32px]     border-background-active  justify-center shadow-[0px_-250px_750px_-48px_rgba(255,255,255,100)] ">
      <div className="w-full h-[250px] bg-gradient-to-b from-[#fff] to-[#fff]/0"></div>
      <div className="heading-two">
        Read this Case Study of {casestudyDetails?.project.title}.
      </div>
      <form onSubmit={handleSubmit} className=" flex flex-col gap-[48px]">
        <InputField
          header="Enter password to view the full Casestudy."
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" className="flex flex-col">
          <MyButton type="primarybutton" className="w-full">
            {" "}
            Continue Reading
          </MyButton>
        </button>
      </form>
    </section>
  );
};

export default PasswordEntry;
