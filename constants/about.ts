import type { InfoItem, SocialLink } from "@/types/about";

export const INFO_ITEMS: InfoItem[] = [
  { label: "Contact",          value: process.env.NEXT_PUBLIC_EMAIL ?? "" },
  { label: "Phone",            value: process.env.NEXT_PUBLIC_PHONE ?? "" },
  { label: "Date of birth",    value: "August 8, 2007"                    },
  { label: "Spoken Languages", value: "Turkish · Azerbaijani · English"   },
  { label: "Interest",         value: "Reading, Journey, Music"           },
] as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    href: process.env.NEXT_PUBLIC_LINKEDIN ?? "https://linkedin.com",
    src:  "https://nichol-vuejs.vercel.app/img/linkedIn.0f020102.svg",
    alt:  "LinkedIn",
  },
  {
    href: "https://dribbble.com",
    src:  "https://nichol-vuejs.vercel.app/img/dribbble.f04aa610.svg",
    alt:  "Dribbble",
  },
  {
    href: "https://figma.com",
    src:  "https://nichol-vuejs.vercel.app/img/figma.112cf8ac.svg",
    alt:  "Figma",
  },
  {
    href: "https://discord.com",
    src:  "https://nichol-vuejs.vercel.app/img/discord.0fdf73e6.svg",
    alt:  "Discord",
  },
  {
    href: "https://twitter.com",
    src:  "https://nichol-vuejs.vercel.app/img/twitter.a900c8ff.svg",
    alt:  "Twitter",
  },
] as const;