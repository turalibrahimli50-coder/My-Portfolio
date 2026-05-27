import type { Skill } from "@/types/skills";

export const SKILLS: Skill[] = [
  { src: "/icons/react.jpg",      name: "React",      level: "95%" },
  { src: "/icons/figma.png",    name: "Next.js",    level: "90%" },
  { src: "/icons/typescript.jpg", name: "TypeScript", level: "85%" },
  { src: "/icons/tailwind.png",   name: "Tailwind",   level: "90%" },
  { src: "/icons/nextjs.webp",      name: "Figma",      level: "80%" },
] as const;