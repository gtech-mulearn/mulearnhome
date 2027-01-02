import {
  Briefcase,
  CalendarDays,
  Compass,
  GraduationCap,
  Handshake,
  MonitorPlay,
  Users,
} from "lucide-react";
import type { ImageCard } from "@/components/sections";
import { cdnUrl } from "@/shared/api/cdn";

const events: ImageCard[] = [
  {
    name: "GTA: SandShore",
    description:
      "A 24-hour offline hackathon with AI/ML, AR/VR, web and app development tracks, held in Vadanapilly, Thrissur.",
    image: cdnUrl("src/modules/Public/KKEM/assets/past_events/gtas.webp"),
    link: "https://gta.mulearn.org",
    date: "11–12 November 2023",
  },
  {
    name: "GTA: CodeStorm",
    description:
      "The first hackathon of the Grand Tech Adventure series: 24 hours of building in a gamified, team-based format.",
    image: cdnUrl("src/modules/Public/KKEM/assets/past_events/gtac.webp"),
    link: "https://gta.mulearn.org/codestorm",
    date: "19–20 August 2023",
  },
  {
    name: "Learning Fest",
    description:
      "A series of bootcamps to upskill in various domains and earn karma and opportunities.",
    image: cdnUrl("src/modules/Public/KKEM/assets/past_events/lf.webp"),
    date: "7 August 2023",
  },
  {
    name: "Beyond Us Hackathon",
    description:
      "A 24-hour online hackathon held as part of Kerala Skill Express, with design and software tracks.",
    image: cdnUrl("src/modules/Public/KKEM/assets/past_events/buh.webp"),
    link: "/kkem/events/beyondus",
    date: "8–9 July 2023",
  },
  {
    name: "Karma Fest",
    description:
      "Learners earned karma points by completing learning tracks and tasks and joining themed mini-hackathons.",
    image: cdnUrl("src/modules/Public/KKEM/assets/past_events/kf.webp"),
    date: "May 2023",
  },
];

const winnersDesign: ImageCard[] = [
  {
    name: "First prize: Team DT12",
    members: ["Adarsh Mohan K S"],
    description:
      "Adarsh has managed to create a user interface for an app that helps you schedule your day. The app is designed to be simple and easy to use.",
    image: cdnUrl("src/modules/Public/KKEM/assets/past_events/beyondus/d1.jpg"),
    link: "https://www.figma.com/file/zG7oCsCIlxuvK1uiV5g0TO/Beyond-Us-24-Hour-%7C-Scheduler-App-DT12-(Individual)?type=design&node-id=6-24&mode=design&t=38JirqJdGQl19Szp-0",
  },
  {
    name: "Second prize: Team DT05",
    members: ["Edwin Liby", "Aswin George Thomas", "Nandu Krishnan U"],
    description:
      "A platform design that gives like-minded students a space to network, work together on projects, share achievements and build a sense of community.",
    image: cdnUrl("src/modules/Public/KKEM/assets/past_events/beyondus/d2.jpg"),
  },
  {
    name: "Third prize: Team DT08",
    members: ["Abhinav K", "Albert Joe Justine", "Anandhu P", "Omar Muqtar K K"],
    description:
      "Mobile Application: We have designed a mobile application that allows users to easily record attendance. The app will have an intuitive interface with options to input the name of the attendee and their entry time.",
    image: cdnUrl("src/modules/Public/KKEM/assets/past_events/beyondus/d3.jpg"),
    link: "https://www.figma.com/file/gBHFXhyYJNloANQlTbFlN5/Beyond-Us-Hackathon?type=design&node-id=0-1&mode=design&t=InTgCXHZn2TR2WHe-0",
  },
];

const winnersSoftware: ImageCard[] = [
  {
    name: "First prize: Team ST03",
    members: ["Anandhu Ramakrishnan", "Mathews Kuriakose", "Shihab Rahman S", "Vishnu Prathap"],
    description:
      "Introducing CV Wizard from Beyond-Us: the game-changing automated CV parsing tool. With the powerful PyRes Parser, CV Wizard extracts and organizes resume data with precision, saving time for employers.",
    image: cdnUrl("src/modules/Public/KKEM/assets/past_events/beyondus/s1.jpg"),
    link: "https://github.com/shihabsaleem/CV-BeyondUs",
  },
  {
    name: "Second prize: Team ST10",
    members: ["Maneesha Moncy", "Sidharth AJ", "Vyshnav CJ"],
    description:
      "A student community platform where learners with shared interests can connect, collaborate on projects and showcase what they have achieved.",
    image: cdnUrl("src/modules/Public/KKEM/assets/past_events/beyondus/s2.jpg"),
  },
  {
    name: "Third prize: Team ST13",
    members: ["B Akash", "Arunkumar D", "S Suryan", "Arjun S"],
    description:
      "Ekipa is a comprehensive team management and task allocation platform designed to streamline collaboration and enhance productivity within teams.",
    image: cdnUrl("src/modules/Public/KKEM/assets/past_events/beyondus/s3.jpg"),
    link: "https://github.com/suryan-s/Ekipa",
  },
];

export const kkem = {
  websiteUrl: "https://knowledgemission.kerala.gov.in/",
  support: [
    {
      icon: Briefcase,
      title: "Jobs and internships",
      description:
        "Job seekers create a profile on DWMS, the mission's online platform, and apply to registered employers.",
    },
    {
      icon: GraduationCap,
      title: "Skills training",
      description: "Training programmes run through partner agencies, matched to career goals.",
    },
    {
      icon: Compass,
      title: "Career guidance",
      description: "Counselling and ongoing support to help job seekers choose a direction.",
    },
    {
      icon: Handshake,
      title: "Work readiness",
      description: "Guided practice in workplace communication and interviews.",
    },
  ],
  stats: [
    { value: 21, suffix: " lakh+", label: "Registered talent" },
    { value: 8400, suffix: "+", label: "Employers" },
    { value: 800, suffix: "+", label: "Skill programmes" },
    { value: 100, suffix: "+", label: "Skill partners" },
  ],
  steps: [
    {
      title: "Create your profile",
      description: "Register on DWMS as a job seeker.",
    },
    {
      title: "Add your skills",
      description: "List your recent training and courses so employers can find you.",
    },
    {
      title: "Prepare",
      description: "Use the skill catalogue, career guidance and interview practice.",
    },
    {
      title: "Apply",
      description: "Search the job and internship openings and apply from your dashboard.",
    },
  ],
  events,
  beyondUsDetails: [
    { icon: CalendarDays, title: "When", description: "8–9 July 2023" },
    { icon: MonitorPlay, title: "Format", description: "24 hours, online on Discord" },
    {
      icon: Users,
      title: "Organisers",
      description: "Kerala Knowledge Economy Mission in association with µLearn",
    },
  ],
  beyondUsStats: [
    { value: 375, suffix: "+", label: "Registrations" },
    { value: 200, suffix: "+", label: "Participants" },
    { value: 50, prefix: "₹", suffix: "K", label: "In prizes" },
  ],
  winnersDesign,
  winnersSoftware,
};
