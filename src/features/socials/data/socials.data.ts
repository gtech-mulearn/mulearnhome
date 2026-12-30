import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import type { InterestChannel, SocialChannel } from "../types/socials.types";

export const GITHUB_URL = "https://github.com/gtech-mulearn";

export const mainChannels: SocialChannel[] = [
  {
    icon: FaInstagram,
    name: "Instagram",
    handle: "@mulearn.official",
    href: "https://instagram.com/mulearn.official",
    color: "bg-[#e4405f]",
  },
  {
    icon: FaWhatsapp,
    name: "WhatsApp Channel",
    handle: "µLearn Foundation",
    href: "https://whatsapp.com/channel/0029VaylbVgICVfsfN2SZc14",
    color: "bg-[#25d366]",
  },
  {
    icon: FaYoutube,
    name: "YouTube",
    handle: "µLearn",
    href: "https://youtube.com/c/mulearn",
    color: "bg-[#ff0000]",
  },
  {
    icon: FaLinkedinIn,
    name: "LinkedIn",
    handle: "µLearn",
    href: "https://linkedin.com/company/mulearn",
    color: "bg-[#0a66c2]",
  },
  {
    icon: FaXTwitter,
    name: "X",
    handle: "@mulearnofficial",
    href: "https://x.com/mulearnofficial",
    color: "bg-foreground",
  },
  {
    icon: FaFacebookF,
    name: "Facebook",
    handle: "gtechmulearn",
    href: "https://facebook.com/gtechmulearn",
    color: "bg-[#1877f2]",
  },
];

export const interestChannels: InterestChannel[] = [
  { topic: "Jobs and internships", handle: "mu.careers" },
  { topic: "Campus chapters", handle: "mu.campus" },
  { topic: "Technology", handle: "mu.tech_" },
  { topic: "Design", handle: "mu.designers" },
  { topic: "Videos", handle: "mu__tv" },
  { topic: "Gaming", handle: "muplay.gg" },
  { topic: "Comics", handle: "mu.comics" },
  { topic: "Film club", handle: "mu.v_filmclub" },
  { topic: "Mument", handle: "mument.mulearn" },
];
