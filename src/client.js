import { createClient } from "@sanity/client";

const client = createClient({
  projectId: "khjra8wu",
  // process.env.SANITY_STUDIO_DATASET,
  // dataset: "test",
  dataset: "production",
  apiVersion: "2021-10-21",
  useCdn: true,
  erspective: "previewDrafts", // 'raw' | 'published' | 'previewDrafts'
});

export default client;
