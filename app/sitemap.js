import { projects } from "./sections/projects/data";

export default function sitemap() {
  const home = "https://www.siddhantachandra.com";
  return [
    { url: home, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    ...projects.map(({ slug }) => ({
      url: `${home}/projects/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    })),
  ];
}
