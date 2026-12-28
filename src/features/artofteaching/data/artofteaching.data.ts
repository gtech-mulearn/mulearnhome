import type { Step } from "@/components/sections";

export interface ArtOfTeachingMentor {
  name: string;
  designation: string;
  image?: string;
  linkedIn?: string;
}

export const artOfTeachingMentors: ArtOfTeachingMentor[] = [
  {
    name: "Dr T M George",
    designation: "Former Principal at Mar Baselios College of Engineering and Technology",
    linkedIn: "https://linkedin.com/in/dr-t-m-george-87b86028",
  },
  {
    name: "Ann Andrews",
    designation: "Product | Technology & Data Strategy | NYU & Columbia Fellow",
    linkedIn: "https://linkedin.com/in/annandrews",
  },
  {
    name: "Rajeev J Sebastian",
    designation: "CEO Alokin Software Private Limited",
    linkedIn: "https://linkedin.com/in/rajeevjs",
  },
];

export const artOfTeachingLevels: Step[] = [
  {
    title: "Level 1",
    description: "Task 1 - Video submission explaining a selected topic.",
  },
  {
    title: "Level 2",
    description: "Task 2 - Detailed document submission of the designed course curriculum.",
  },
];

export const artOfTeachingVideos = {
  main: {
    id: "r5izRx-4j68",
    title: "Art of Teaching: Teaching simplified, learning amplified",
  },
  firstEdition: { id: "vPLuA5kXoBI", title: "Art of Teaching winners" },
  archives: [
    { id: "Wmo0StqW9Kc", title: "Tony Varghese, Amal Jyothi College of Engineering" },
    { id: "TEylubYDzhQ", title: "Anuroop K B, Adi Shankara Institute" },
    { id: "jRcseEVk2sk", title: "Divya Mohanan, MES College of Engineering" },
  ],
};
