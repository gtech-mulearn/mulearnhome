export const siteConfig = {
  name: "µLearn",
  shortName: "µLearn",
  description:
    "µLearn is a nonprofit peer-learning community from Kerala, India. Learners join interest groups, build real projects and earn karma points as proof of work.",
  url: "https://mulearn.org/",
  ogImage: "/assets/logo.webp",
  creator: "µLearn",
  keywords: [
    "mulearn",
    "peer learning",
    "interest groups",
    "student community",
    "karma",
    "peer-to-peer learning",
    "proof-of-work learning",
    "self-directed learning",
    "campus community",
    "college chapter",
    "student led community",
    "skill development",
    "micro groups",
    "kerala knowledge economy mission",
    "kkem",
    "open source community",
    "student innovation",
    "mentorship program",
    "hackathon community",
    "gamified learning",
  ],
} as const;

export type SiteConfig = typeof siteConfig;
