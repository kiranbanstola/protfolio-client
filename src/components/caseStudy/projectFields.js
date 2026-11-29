// Shared Sanity query pieces — one place for every page that lists projects.

const IMAGE = `{ asset->{ _id, url } }`;

const PORTABLE_TEXT = `overview[]{
  ...,
  _type == "block" => { ... },
  _type == "image" => { ..., asset->{ _id, url } }
}`;

export const PROJECT_FIELDS = `
  _id,
  id,
  projectname,
  isNDA,
  password,
  project{
    title,
    role,
    duration,
    teamdescription,
    summary,
    logoImage ${IMAGE},
    heroImage ${IMAGE},
    mainImage ${IMAGE},
    featuredImage ${IMAGE}
  },
  projectintro{ ${PORTABLE_TEXT} },
  projectlink{ wlink, alink, ilink },
  detail{ ${PORTABLE_TEXT} },
  buttonlabel
`;

// Home page: highlighted projects only
export const HIGHLIGHTED_PROJECTS_QUERY = `*[_type == "post" && highlight == true] | order(id asc) { ${PROJECT_FIELDS} }`;

// Works page: everything
export const ALL_PROJECTS_QUERY = `*[_type == "post"] | order(id asc) { ${PROJECT_FIELDS} }`;
