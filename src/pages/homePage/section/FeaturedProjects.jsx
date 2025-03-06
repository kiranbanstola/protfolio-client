import React, { useEffect, useState } from "react";
import { Drawer } from "vaul";
import client from "../../../client.js";
import FeaturedWork from "../../../components/ui/card/FeaturedWork.jsx";
import AboutProject from "../../workPage/section/AboutProject.jsx";
import Detail from "../../workPage/section/Detail.jsx";
import MyButton from "../../../components/ui/MyButton.jsx";
import { ArrowRight } from "@phosphor-icons/react";
import GradBlur from "../../../components/header/GradBlur.jsx";

const FeaturedProjectsSection = () => {
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [open, setOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isLocked, setIsLocked] = useState(true);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    client
      .fetch(
        `*[_type == "post" && isfeatured == true] | order(featuredorder asc) {
          id,
          isNDA,
          password,
          project{
            title,
            role,
            duration,
            teamdescription,
            summary,
            logoImage { asset->{ _id, url } },
            mainImage { asset->{ _id, url } },
            featuredImage { asset->{ _id, url } }
          },
          projectintro{
            overview[]{
              ...,
              _type == "block" => { ... },
              _type == "image" => { ..., asset->{ _id, url } }
            }
          },
          projectlink{
            wlink,
            alink,
            ilink
          },
          detail{
            overview[]{
              ...,
              _type == "block" => { ... },
              _type == "image" => { ..., asset->{ _id, url } }
            }
          }
        }`
      )
      .then(setFeaturedProjects)
      .catch(console.error);
  }, []);

  const handleUnlock = () => {
    setIsLocked(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === selectedProject?.password) {
      handleUnlock();
    } else {
      setError("Incorrect password. Please contact for further information");
    }
  };

  return (
    <Drawer.Root
      open={open}
      onOpenChange={(isOpen) => {
        setOpen(isOpen);
        if (!isOpen) {
          setPassword("");
          setError("");
        }
      }}
    >
      {/* Section Header */}
      <p className="heading-four text-center uppercase tracking-[8px] mb-4">
        SELECTED PROJECTS
      </p>
      <hr />

      {/* List of Featured Projects */}
      {featuredProjects.map((post) => (
        <Drawer.Trigger
          asChild
          key={post._id}
          className="hover:cursor-pointer"
          onClick={() => {
            setSelectedProject(post);
            setIsLocked(post.isNDA || false);
            setOpen(true);
          }}
        >
          <span>
            <FeaturedWork post={post} />
          </span>
        </Drawer.Trigger>
      ))}

      {/* Drawer Content */}
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/10 z-40 backdrop-blur-[4px]" />
        <Drawer.Content className=" flex flex-col rounded-t-3xl bg-white   h-[95%] fixed bottom-0 left-0 right-0 outline-none z-[100]">
          {/* Drawer Handle */}
          <div
            aria-hidden
            className="mx-auto w-24 h-2 flex-shrink-0 rounded-full bg-neutral-400 mt-6 mb-12"
          />

          {/* Selected Project Details */}
          {selectedProject && (
            <>
              {selectedProject.isNDA && isLocked ? (
                <section className="w-full py-[80px] flex flex-col gap-[32px] justify-center items-center ]">
                  <span className="w-full text-center heading-one text-neutral-900">
                    Continue Reading Casestudy {selectedProject.project.title}
                  </span>
                  <div>
                    <form
                      onSubmit={handleSubmit}
                      className="max-w-[480px] flex flex-row items-center border-2 rounded-full p-2 bg-base-white hover:border-neutral-300 focus-within:bg-neutral-25 focus-within:border-neutral-600 transition ease-in-out duration-[600ms]"
                    >
                      <input
                        className="px-6 py-3 rounded-full body-one w-full focus:outline-none bg-transparent"
                        placeholder="Password to Unlock"
                        type="password"
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          setError("");
                        }}
                      />

                      <span type="submit">
                        <MyButton
                          type="primarybutton"
                          icon={<ArrowRight size={24} />}
                        />
                      </span>
                    </form>
                  </div>
                  {error && <p className="text-red-500">{error}</p>}
                </section>
              ) : (
                <section className="w-full h-full overflow-y-scroll relative">
                  <div className="flex flex-col max-w-6xl mx-auto gap-10">
                    <AboutProject
                      project={selectedProject.project}
                      projectintro={selectedProject.projectintro}
                      projectlink={selectedProject.projectlink}
                    />
                    <Detail detail={selectedProject.detail} />
                    <Detail detail={selectedProject.detail} />
                  </div>
                  <div className="sticky bottom-0 left-0 right-0 z-[100] h-32">
                    <GradBlur />
                  </div>
                </section>
              )}
            </>
          )}
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
};

export default FeaturedProjectsSection;
