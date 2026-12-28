import type { GalleryItem } from "../types/impact-gallery.types";

export const galleryData: GalleryItem[] = [
  {
    id: "1",
    title: "Victory Unlocked at ExploitX!",
    description:
      "A proud moment for the µLearn Cybersecurity community as Krishna Rajeev, our Cybersecurity IG Lead, and Athul Prakash N J clinch the 2nd Runner-up position at the National Level CTF ExploitX, held at Chennai Institute of Technology! They also earned a job offer from SecLance and a VIP+ subscription from HackTheBox. A true testament to dedication and continuous learning!",
    members: ["Krishna Rajeev", "Athul Prakash N J"],
    image: "/assets/impact-gallery/00.webp",
    category: "students",
    type: "image",
  },
  {
    id: "2",
    title: "Rising Beyond Limits",
    description:
      "Mufeed VH, mentor of the Cybersecurity Interest Group, and Vivek R, mentor of the Research Papers Interest Group, founders of Devika AI and co-founders of Stition.ai, have been incubated into Y Combinator. This moment marks a proud win for the entire ecosystem, showcasing the power of dedication, skill, and visionary thinking.",
    members: ["Mufeed VH", "Vivek R"],
    image: "/assets/impact-gallery/congratulations.webp",
    category: "mentors",
    type: "image",
  },
  {
    id: "3",
    title: "Students Win ₹18 Lakh in Meta's Global Hackathon!",
    description:
      "Twenty-seven of the two hundred winners of a worldwide challenge conducted by Meta were from µLearn! The challenge was to create Instagram filters using Spark AR. Participation from Kerala in such challenges has often been limited owing to a lack of resources to acquire the knowhow to crack the task. Participants of the bootcamp went on to win cash prizes worth eighteen lakh rupees!",
    image: "/assets/impact-gallery/meta-global-hackathon.webp",
    category: "impact-stories",
    type: "image",
  },
  {
    id: "4",
    title: "Open Source Champions Rise!",
    description:
      "A proud moment for the µLearn community as our team earns official recognition from the Beckn ecosystem for their successful PR merge into the Beckn-onix repo. Their dedication, collaboration, and commitment to open-source innovation continue to showcase what passionate youth can achieve together!",
    members: ["Mishal Abdullah", "Aswin Asok", "M Viraj Prabhu", "Adarsh Mohan K S"],
    image: "/assets/impact-gallery/beckn-success.webp",
    category: "impact-stories",
    type: "image",
  },
  {
    id: "5",
    title: "One Step Closer to Open-Source Greatness!",
    description:
      "A proud milestone as µLearn member Mishal Abdullah gets officially recognized as a Beckn open-source contributor with a successful PR merge into the Beckn-onix repository. A true example of consistency, learning, and community-driven growth. Here’s to many more wins ahead!",
    members: ["Mishal Abdullah"],
    image: "/assets/impact-gallery/thanks.webp",
    category: "impact-stories",
    type: "image",
  },
  {
    id: "6",
    title: "Rising to the Global Stage!",
    description:
      "A proud moment for µLearn as our Cybersecurity Lead Krishna Rajeev and team MCSC break barriers at the Kaspersky CTF 2025, finishing 8th globally, in the top 10 in Asia/Oceania, and 3rd among Indian teams. A true testament to relentless passion, skill, and teamwork—proof that consistent effort turns ambition into achievement.",
    members: ["Krishna Rajeev"],
    image: "/assets/impact-gallery/ctf.webp",
    category: "impact-stories",
    type: "image",
  },
];

export const galleryCategories = [
  { id: "all", label: "All", count: galleryData.length },
  {
    id: "events",
    label: "Events",
    count: galleryData.filter((item) => item.category === "events").length,
  },
  {
    id: "students",
    label: "Students",
    count: galleryData.filter((item) => item.category === "students").length,
  },
  {
    id: "companies",
    label: "Companies",
    count: galleryData.filter((item) => item.category === "companies").length,
  },
  {
    id: "mentors",
    label: "Mentors",
    count: galleryData.filter((item) => item.category === "mentors").length,
  },
  {
    id: "impact-stories",
    label: "Impact Stories",
    count: galleryData.filter((item) => item.category === "impact-stories").length,
  },
];
