import { useEffect, useState } from "react";
import PageView from "../../components/pageView/PageView";
import Buymecoffee from "../../components/ui/Buymecoffee";
import ResourcesCard from "../../components/ui/card/ResourcesCard";

import SectionTitle from "../../components/ui/SectionTitle";
import SEOComponent from "../../components/seo/SEOComponent";
import client from "../../client.js";
import ResourcesCardSkeleton from "../../components/skeletonLoading/ResourcesCardSkeleton.jsx";
import { Link } from "react-router-dom";

const ResourcesPage = () => {
  const [allresources, setallresources] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    client
      .fetch(
        `*[_type == "resources"]{
          name,
          link,
          downloads,
          buttonlabel,
            image{
              asset->{
                _id,
                url
              },
          },
        }`
      )
      .then((data) => {
        data.sort((a, b) => parseInt(b.downloads) - parseInt(a.downloads));

        // console.log(data);
        setallresources(data);
        setLoading(false);
      })
      .catch(console.error);
  }, []);
  return (
    <PageView>
      <SEOComponent
        title=" Resources - Kiran Banstola "
        description="Sharing the files that will be helpful for you."
        meta={[
          // Extra
          {
            name: "twitter:domain",
            content: "kiranbanstola.com",
          },
          {
            name: "og:type",
            content: "website",
          },
          {
            name: "twitter:card",
            content: "summary_large_image",
          },
          {
            name: "twitter:site",
            content: "@kiranbanstola",
          },

          // URL
          {
            name: "og:url",
            content: "https://www.kiranbanstola.com/resources",
          },
          {
            name: "twitter:url",
            content: "https://www.kiranbanstola.com/resources",
          },
          // Title
          {
            name: "og:title",
            content: "Resources - Kiran Banstola",
          },
          {
            name: "twitter:title",
            content: "Resources - Kiran Banstola",
          },
          // Description
          {
            name: "og:description",
            content: "Sharing the files that will be helpful for you.",
          },
          {
            name: "twitter:description",
            content: "Sharing the files that will be helpful for you.",
          },

          // Image
          {
            name: "og:image",
            content:
              "https://www.kiranbanstola.com/static/media/ogimage.2be8aba10864bee4f744.png",
          },
          {
            name: "twitter:image",
            content:
              "https://www.kiranbanstola.com/static/media/ogimage.2be8aba10864bee4f744.png",
          },
        ]}
        key="ui kits, figma, figma community, figma resources, iphone mockup, iphone 15 mockup, mobile login, mobile login flow, mobile login ui, website login, website login flow, website login ui, sticky notes, ui components, ui design, ui inspiration, ui resources, free ui kits, ui kit downloads, iphone mockup downloads, login flow downloads, sticky notes downloads, iphone screens, mobile screens, mobile ui, website ui, web ui, ui elements, icons, illustrations, mobile templates, web templates, templates, resources, downloads, community files, ui designer resources, product designer resources, design resources, figma libraries, figma widgets, design systems, style guides, wireframe kits, prototype kits, icon sets, presentation templates, brand kits, sticker sheets, design freebies, mobile app design, mobile design, mobile ui design, app design, ios design, android design, login, sign up, register, account, profile, forgot password, website design, web design, web ui design, homepage, about, contact, blog, sticky notes, notes, widgets, reminders, memos, sketch, adobe xd, invision, zeplin, avocode, abstract, interaction design, visual design, user interface, user experience, usability, simplicity, consistency"
      />

      <section>
        <SectionTitle
          title="Resources Helpful for you"
          description="Sharing the files that will be helpful for you."
        />
        {loading ? (
          <section className="grid grid-rows lg:grid-cols-3 md:grid-cols-2   gap-[24px]">
            <ResourcesCardSkeleton />
            <ResourcesCardSkeleton />
            <ResourcesCardSkeleton />
          </section>
        ) : (
          <section className="grid grid-rows lg:grid-cols-3 md:grid-cols-2 gap-[24px]">
            {allresources &&
              allresources.map((resources) => (
                <Link
                  key={resources.name}
                  href={resources.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  <ResourcesCard resources={resources} imgalt="your-alt-text" />
                </Link>
              ))}
          </section>
        )}
      </section>

      <div className="mt-[32px]">
        <Buymecoffee label="Like the resources? You can support me." />
      </div>
    </PageView>
  );
};

export default ResourcesPage;
