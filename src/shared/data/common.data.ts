import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
import { clientEnv } from "@/config/env.client";
import { organization } from "@/config/organization";

export const navItems = [
  {
    label: "About",
    submenu: {
      "Key Pages": [
        { label: "Manifesto", href: "/manifesto" },
        { label: "Founder's Message", href: "/founders-message" },
        { label: "Team", href: "/team" },
        { label: "Reports and Accounts", href: "/reports" },
        {
          label: "Impact Gallery",
          href: "/impact-gallery",
        },
        {
          label: "FAQ",
          href: "/faq",
        },
        { label: "Events", href: "/events" },
      ],
      "Flagship Initiatives": [
        { label: "Launchpad", href: "https://launchpad.mulearn.org/" },
        { label: "Permute", href: "https://permute.mulearn.org/" },
        { label: "Top100 Series", href: "https://top100series.com/" },
        { label: "Art of Teaching", href: "/artofteaching" },
        { label: "In50Hours", href: "/in50hours" },
        { label: "Trivial Ideas", href: "/trivial-ideas" },
        { label: "KKEM", href: "/kkem" },
        { label: "YIP", href: "/yip" },
      ],
      Others: [
        {
          label: "MuBook",
          href: "https://mulearn.org/r/mubook",
        },
        {
          label: "Career Labs",
          href: "/careers",
        },
        {
          label: "Contact Us",
          href: "/contact",
        },
        {
          label: "Testimonials",
          href: "/testimonials",
        },
        {
          label: "Socials",
          href: "/socials",
        },
        {
          label: "Gallery",
          href: "/gallery",
        },
        {
          label: "Contribution Leaderboard",
          href: "https://contributors.mulearn.org/",
        },
      ],
    },
  },
  {
    label: "Why µLearn?",
    href: "https://youtu.be/ehdSEL_s050",
    submenu: null,
  },
  {
    label: "Be A Part of Us",
    submenu: {
      "Join Us": [
        { label: "Company", href: "/be-a-part/company" },
        { label: "Campus", href: "/be-a-part/campus" },
        { label: "Enablers", href: "/be-a-part/enablers" },
        { label: "Learners", href: "/be-a-part/learners" },
        { label: "Campus Logo Generator", href: "/campus-logo-generator" },
        {
          label: "Problem Statements",
          href: `${clientEnv.NEXT_PUBLIC_APP_URL}dashboard/problem-statements`,
        },
      ],
      Partners: [
        { label: "Community Partners", href: "/partners/community-partners" },
        { label: "Company Partners", href: "/partners/company-partners" },
      ],
    },
  },
  {
    label: "Mentorship",
    href: `${clientEnv.NEXT_PUBLIC_APP_URL}dashboard/search/mentors`,
    submenu: null,
  },
  {
    label: "Learning",
    href: "/learning-circle",
    submenu: {
      Explore: [
        {
          label: "Level Structure",
          href: "/level-structure",
        },
        {
          label: "Interest Groups",
          href: "/interest-groups",
        },
        {
          label: "Learning Circle",
          href: "/learning-circle",
        },
        {
          label: "Learning Paths",
          href: `${clientEnv.NEXT_PUBLIC_APP_URL}dashboard/mujourney`,
        },
      ],
    },
  },
  {
    label: "Donate",
    href: "/donate",
    submenu: null,
  },
  {
    label: "Docs",
    href: "https://docs.mulearn.org",
    submenu: null,
  },
];

export const footer = [
  {
    title: "Quick Links",
    links: [
      // { title: "Blog", url: "https://gtechmulearn.medium.com/" },
      { title: "Team", url: "/team" },
      { title: "Career Labs", url: "/careers" },
      { title: "Interest Groups", url: "/interest-groups" },
      { title: "FAQ", url: "/faq" },
      { title: "Contact Us", url: "/contact" },
      { title: "Donate", url: "/donate" },
      { title: "Docs", url: "https://docs.mulearn.org" },
    ],
  },
  {
    title: "Be Part of Us",
    links: [
      { title: "Campus", url: "/be-a-part/campus" },
      { title: "Company", url: "/be-a-part/company" },
      {
        title: "Learners",
        url: "/be-a-part/learners",
      },
      {
        title: "Mentorship",
        url: `${clientEnv.NEXT_PUBLIC_APP_URL}dashboard/search/mentors`,
      },
    ],
  },
  {
    title: "Legal",
    links: [
      { title: "Reports and Accounts", url: "/reports" },
      { title: "Terms and Conditions", url: "/terms-and-conditions" },
      { title: "Privacy Policy", url: "/privacy-policy" },
      { title: "Refund Policy", url: "/refund-policy" },
      { title: "Cookie Settings", url: "#cookie-settings" },
    ],
  },
];

export const socials = [
  {
    icon: FaLinkedin,
    url: "https://linkedin.com/company/mulearn",
    label: "LinkedIn",
  },
  {
    icon: FaInstagram,
    url: "https://instagram.com/mulearn.official/",
    label: "Instagram",
  },
  {
    icon: FaYoutube,
    url: "https://youtube.com/c/mulearn",
    label: "YouTube",
  },
  {
    icon: FaFacebook,
    url: "https://facebook.com/gtechmulearn",
    label: "Facebook",
  },
];

/** Official store listings for the µLearn mobile app, shown as store badges. */
export const appStores = [
  {
    name: "Google Play",
    url: "https://play.google.com/store/apps/details?id=org.mulearn.app&hl=en_IN",
    badge: "/assets/stores/google-play-badge.svg",
  },
  {
    name: "the App Store",
    url: "https://apps.apple.com/us/app/mulearn/id6835360867",
    badge: "/assets/stores/app-store-badge.svg",
  },
];

export const contactInfo = {
  copyright: `${organization.legalName} | Copyright © ${new Date().getFullYear()} All rights reserved.`,
  address: organization.address,
  email: organization.email,
  website: "mulearn.org",
};
