import { ArrowUpRight } from "@phosphor-icons/react";

// One row of the facts table: grey label left, dark value right
const Row = ({ label, children }) => (
  <div className="flex items-center justify-between gap-6 border-t border-neutral-200 py-5 body-one">
    <dt className="text-neutral-500">{label}</dt>
    <dd className="text-right text-neutral-900">{children}</dd>
  </div>
);

const LinkValue = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    className="inline-flex items-center gap-1 hover:text-neutral-500 transition-colors"
  >
    {children}
    <ArrowUpRight size={16} />
  </a>
);

const hostname = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
};

const AboutProject = ({ name, project, projectlink }) => {
  const logoUrl = project?.logoImage?.asset?.url;

  return (
    <section className="flex w-full max-w-[460px] flex-col gap-8">
      {/* Logo + name */}
      <div className="flex items-center gap-3">
        {logoUrl && (
          <img src={logoUrl} alt="" className="h-12 w-12 object-contain" />
        )}
        <h2 className="display-two text-neutral-900">{name}</h2>
      </div>

      {/* Tagline */}
      {typeof project?.summary === "string" && project.summary && (
        <p className="body-one text-neutral-500">{project.summary}</p>
      )}

      {/* Facts */}
      <dl>
        {project?.role && <Row label="Role">{project.role}</Row>}
        {project?.duration && <Row label="Duration">{project.duration}</Row>}
        {project?.teamdescription && (
          <Row label="Team">{project.teamdescription}</Row>
        )}
        {projectlink?.wlink && (
          <Row label="Website">
            <LinkValue href={projectlink.wlink}>
              {hostname(projectlink.wlink)}
            </LinkValue>
          </Row>
        )}
        {projectlink?.ilink && (
          <Row label="iOS">
            <LinkValue href={projectlink.ilink}>App Store</LinkValue>
          </Row>
        )}
        {projectlink?.alink && (
          <Row label="Android">
            <LinkValue href={projectlink.alink}>Google Play</LinkValue>
          </Row>
        )}
      </dl>
    </section>
  );
};

export default AboutProject;
