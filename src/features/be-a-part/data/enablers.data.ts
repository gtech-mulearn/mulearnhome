import {
  Award,
  Briefcase,
  Building2,
  Compass,
  Layers,
  Lightbulb,
  type LucideIcon,
  UserCheck,
  Users,
} from "lucide-react";

export interface EnablerFeature {
  text: string;
  icon: LucideIcon;
}

export const enablerFeatures: EnablerFeature[] = [
  {
    text: "Provide direction and ensure healthy chapter functioning",
    icon: Compass,
  },
  {
    text: "Guide student leads when needed",
    icon: UserCheck,
  },
  {
    text: "Support a culture of exploration and practical learning",
    icon: Lightbulb,
  },
  {
    text: "Facilitate industry or campus-level opportunities",
    icon: Briefcase,
  },
];

export const enablerBenefits = [
  {
    icon: Layers,
    title: "Structured Framework",
    description: "Clear guidelines for smooth chapter functioning.",
  },
  {
    icon: Users,
    title: "Community Impact",
    description:
      "Bridge the gap between education and employment by fueling the next generation of talent.",
  },
  {
    icon: Building2,
    title: "Campus Impact",
    description:
      "Enable portfolios, projects and student-led initiatives that enhance institution reputation.",
  },
  {
    icon: Award,
    title: "Faculty Recognition",
    description:
      "Get recognised for mentoring student communities and the skilling outcomes they deliver.",
  },
];

export const enablerOnboardingSteps = [
  { title: "Create your µLearn account", description: "Register as a µLearn Enabler." },
  {
    title: "Connect with your chapter leads",
    description: "Know their interests, abilities and plans.",
  },
  {
    title: "Review chapter health",
    description: "Analyse the chapter's current growth and design your own plan.",
  },
  {
    title: "Conduct periodic check-ins",
    description: "Hold weekly or monthly meetings to see the impact of recent activities.",
  },
  {
    title: "Encourage task completions",
    description: "Help students complete tasks, collaborate and grow their karma points.",
  },
];

export const enablerSuccessStories = [
  {
    name: "Dr. A G Mathew",
    role: "Principal, St. Thomas Institute of Science and Technology",
    url: "https://youtu.be/oyvb4-decaY",
    thumbnail: "/assets/be-a-part/thumbnails/ag-mathew.webp",
  },
  {
    name: "Dr. Neelakantan P C",
    role: "Principal, Muthoot Institute of Science and Technology",
    url: "https://youtu.be/oyvb4-decaY?t=21",
    thumbnail: "/assets/be-a-part/thumbnails/neelakantan-pc.webp",
  },
  {
    name: "Sharika T R",
    role: "Lead Enabler µLearn, Adi Shankara Institute of Engineering and Technology",
    url: "https://youtu.be/oyvb4-decaY?t=63",
    thumbnail: "/assets/be-a-part/thumbnails/sharika-tr.webp",
  },
  {
    name: "Dr. M Manoj",
    role: "Lead Enabler µLearn, Marian Engineering College",
    url: "https://youtu.be/oyvb4-decaY?t=73",
    thumbnail: "/assets/be-a-part/thumbnails/m-manoj.webp",
  },
];
