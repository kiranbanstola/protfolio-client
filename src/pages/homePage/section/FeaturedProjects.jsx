import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import client from "../../../client.js";
import FeaturedWork from "../../../components/ui/card/FeaturedWork.jsx";
import MyButton from "../../../components/ui/MyButton.jsx";
import { ArrowRight } from "@phosphor-icons/react";

const FeaturedProjectsSection = () => {
  const [featuredProjects, setFeaturedProjects] = useState([]);

  useEffect(() => {
    client
      .fetch(
        `*[_type == "post" && isfeatured == true] | order(featuredorder asc){
          id,
          slug,
          isfeatured,
          featuredorder,
          projectLink,
          project{
            logoImage{
              asset->{
                _id,
                url
              }
            },
            featuredImage {
                asset-> {
                  _id,
                  url
                }
            },
            title,
            role,
            duration,
            summary,
            mainImage{
              asset->{
                _id,
                url
              }
            },
          },
          buttonlabel,
        }`
      )
      .then((data) => {
        setFeaturedProjects(data);
        // console.log(data);
      })
      .catch(console.error);
  }, []);

  return (
    <section className=" flex flex-col my-60 gap-4 ">
      <p className="heading-four text-center uppercase tracking-[8px]">
        SELECTED PROJECTS
      </p>
      <hr />
      {featuredProjects.length > 0 && (
        <section className="flex flex-col gap-32 mt-12">
          {featuredProjects.map((post) => (
            <div key={post.id}>
              {post.slug?.current ? (
                <Link
                  to={`/works/${post.slug.current}`}
                  key={`post_${post.id}`}
                >
                  <FeaturedWork post={post} />
                </Link>
              ) : (
                <a href={post.projectLink} target="_blank" rel="noreferrer">
                  <FeaturedWork post={post} />
                </a>
              )}
            </div>
          ))}

          <MyButton
            className="text-center flex w-fit mx-auto items-center  gap-8"
            type="primarybutton"
            text="Explore All Work"
            link="/works"
            icon={<ArrowRight />}
          />
        </section>
      )}
    </section>
  );
};

export default FeaturedProjectsSection;

// import React, { useEffect, useState } from "react";
// import { Drawer } from "vaul";
// import client from "../../../client.js";
// import FeaturedWork from "../../../components/ui/card/FeaturedWork.jsx";

// const FeaturedProjectsSection = () => {
//   const [featuredProjects, setFeaturedProjects] = useState([]);
//   const [open, setOpen] = useState(false);

//   useEffect(() => {
//     client
//       .fetch(
//         `*[_type == "post" && isfeatured == true] | order(featuredorder asc){
//           id,
//           slug,
//           project{
//             logoImage{ asset->{ url } },
//             featuredImage{ asset->{ url } },
//             title,
//             role,
//             duration,
//             summary,
//             mainImage{ asset->{ url } },
//           },
//           buttonlabel,
//         }`
//       )
//       .then(setFeaturedProjects)
//       .catch(console.error);
//   }, []);

//   return (
//     <Drawer.Root open={open} onOpenChange={setOpen}>
//       <p className="heading-four text-center uppercase tracking-[8px] mb-4">
//         SELECTED PROJECTS
//       </p>
//       <hr />
//       {/* {featuredProjects.length > 0 && ( */}
//       {featuredProjects.map((post) => (
//         <Drawer.Trigger asChild>
//           <div className="hover:cusror-pointer">
//             <FeaturedWork post={post} />
//           </div>
//         </Drawer.Trigger>
//       ))}
//       {/* )} */}

//       <Drawer.Portal>
//         <Drawer.Overlay className="fixed inset-0 bg-black/40 " />
//         <Drawer.Content className="fixed flex flex-col z-[999] bg-white rounded-t-2xl rounded-b-lg h-[90vh] top-24 bottom-4 left-4 right-4 outline-none">
//           <div className=" flex flex-col h-full overflow-auto  text-gray-600 max-w-lg mx-auto mt-16 tagline">
//             <div className="mx-auto w-24 h-3 rounded-full bg-gray-300 mb-8" />
//             <p>
//               And your taste is why your work disappoints you. A lot of people
//               never get past this phase, they quit.But there is this gap. For
//               the first couple years you make stuff, it’s just not that good.
//               It’s trying to be good, it has potential, but it’s not. But your
//               taste, the thing that got you into the game, is still killer. And
//               your taste is why your work disappoints you. A lot of people never
//               get past this phase, they quit.But there is this gap. For the
//               first couple years you make stuff, it’s just not that good. It’s
//               trying to be good, it has potential, but it’s not. But your taste,
//               the thing that got you into the game, is still killer. And your
//               taste is why your work disappoints you. A lot of people never get
//               past this phase, they quit.But there is this gap. For the first
//               couple years you make stuff, it’s just not that good. It’s trying
//               to be good, it has potential, but it’s not. But your taste, the
//               thing that got you into the game, is still killer. And your taste
//               is why your work disappoints you. A lot of people never get past
//               this phase, they quit. And your taste is why your work disappoints
//               you. A lot of people never get past this phase, they quit.But
//               there is this gap. For the first couple years you make stuff, it’s
//               just not that good. It’s trying to be good, it has potential, but
//               it’s not. But your taste, the thing that got you into the game, is
//               still killer. And your taste is why your work disappoints you. A
//               lot of people never get past this phase, they quit.But there is
//               this gap. For the first couple years you make stuff, it’s just not
//               that good. It’s trying to be good, it has potential, but it’s not.
//               But your taste, the thing that got you into the game, is still
//               killer. And your taste is why your work disappoints you. A lot of
//               people never get past this phase, they quit.But there is this gap.
//               For the first couple years you make stuff, it’s just not that
//               good. It’s trying to be good, it has potential, but it’s not. But
//               your taste, the thing that got you into the game, is still killer.
//               And your taste is why your work disappoints you. A lot of people
//               never get past this phase, they quit. And your taste is why your
//               work disappoints you. A lot of people never get past this phase,
//               they quit.But there is this gap. For the first couple years you
//               make stuff, it’s just not that good. It’s trying to be good, it
//               has potential, but it’s not. But your taste, the thing that got
//               you into the game, is still killer. And your taste is why your
//               work disappoints you. A lot of people never get past this phase,
//               they quit.But there is this gap. For the first couple years you
//               make stuff, it’s just not that good. It’s trying to be good, it
//               has potential, but it’s not. But your taste, the thing that got
//               you into the game, is still killer. And your taste is why your
//               work disappoints you. A lot of people never get past this phase,
//               they quit.But there is this gap. For the first couple years you
//               make stuff, it’s just not that good. It’s trying to be good, it
//               has potential, but it’s not. But your taste, the thing that got
//               you into the game, is still killer. And your taste is why your
//               work disappoints you. A lot of people never get past this phase,
//               they quit.
//             </p>
//           </div>
//         </Drawer.Content>
//       </Drawer.Portal>
//     </Drawer.Root>
//   );
// };

// export default FeaturedProjectsSection;
