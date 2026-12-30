import {
  BadgeIndianRupee,
  Building2,
  FileText,
  Layers,
  Mail,
  ReceiptIndianRupee,
  Repeat,
  Sparkles,
  UserPlus,
  Users,
} from "lucide-react";
import type { IconListItem } from "@/components/sections";
import { organization } from "@/config/organization";

export const learningQuestions: IconListItem[] = [
  {
    icon: BadgeIndianRupee,
    title: "Is µLearn free?",
    description: "Yes. Joining and learning are free.",
  },
  {
    icon: UserPlus,
    title: "How do I join?",
    description:
      "Create your µLearn account, choose an interest group, then start completing tasks and earning karma points.",
  },
  {
    icon: Sparkles,
    title: "What are karma points?",
    description:
      "Points you earn when you take part, contribute and complete tasks. They work as visible proof of work.",
  },
  {
    icon: Layers,
    title: "How many levels are there?",
    description:
      "Seven. Level 1 starts with introducing yourself, and level 7 connects learners to opportunities.",
  },
  {
    icon: Users,
    title: "When can I join an interest group?",
    description: "From level 1 onwards. By level 4, you go deep in the one you have chosen.",
  },
];

export const organizationQuestions: IconListItem[] = [
  {
    icon: Building2,
    title: "Who runs µLearn?",
    description: `${organization.legalName}, a ${organization.structure}. CIN: ${organization.cin}`,
  },
  {
    icon: ReceiptIndianRupee,
    title: "Is the Foundation registered under 80G and 12A?",
    description: `Not yet. ${organization.taxStatus}`,
  },
  {
    icon: Repeat,
    title: "Can I stop a recurring donation?",
    description: "Yes, at any time. Donations already made are generally non-refundable.",
  },
  {
    icon: FileText,
    title: "Where can I see the accounts?",
    description: "Read the audited financial statements",
    href: "/reports",
  },
  {
    icon: Mail,
    title: "How do I contact µLearn?",
    description: organization.email,
    href: `mailto:${organization.email}`,
  },
];
